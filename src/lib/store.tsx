"use client";

import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";
import { zProject, type Project } from "./schema";

const STORAGE_KEY = "draft_project_v1";
const SAVE_DEBOUNCE = 500;

type ProjectPatch = DeepPartial<Project>;

type ProjectState = {
  project: Project;
};

type ProjectAction =
  | { type: "setProject"; payload: Project }
  | { type: "patchProject"; payload: ProjectPatch }
  | { type: "reset" };

const ProjectStateContext = createContext<ProjectState | undefined>(undefined);
const ProjectDispatchContext = createContext<React.Dispatch<ProjectAction> | undefined>(undefined);

export const createDefaultProject = (): Project => ({
  meta: {
    name: "New Website",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: "1",
  },
  archetype: "brochure",
  ia: {
    primaryNav: [],
    footerNav: [],
    urlMap: [],
    breadcrumbs: false,
  },
  pageTypes: [],
  content: {
    reusableTypes: [],
  },
  visual: {
    palette: [],
    fonts: [],
    tone: { formality: 5, energy: 5, warmth: 5 },
    references: [],
  },
  wireframes: [],
  seo: {
    pages: [],
  },
  integrations: [],
});

function reducer(state: ProjectState, action: ProjectAction): ProjectState {
  switch (action.type) {
    case "setProject": {
      const next = zProject.parse(action.payload);
      return { project: next };
    }
    case "patchProject": {
      const merged = mergeDeep(state.project, action.payload);
      merged.meta = {
        ...merged.meta,
        updatedAt: new Date().toISOString(),
      };
      const next = zProject.parse(merged);
      return { project: next };
    }
    case "reset": {
      return { project: createDefaultProject() };
    }
    default:
      return state;
  }
}

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const initialState = useMemo<ProjectState>(() => {
    const stored = getStoredProject();
    return {
      project: stored ?? createDefaultProject(),
    };
  }, []);

  const [state, dispatch] = useReducer(reducer, initialState);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (timeoutRef.current !== undefined) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.project));
      } catch (error) {
        console.warn("Failed to persist draft project", error);
      }
    }, SAVE_DEBOUNCE);

    return () => {
      if (timeoutRef.current !== undefined) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [state.project]);

  const stateValue = useMemo<ProjectState>(() => ({ project: state.project }), [state.project]);

  return (
    <ProjectStateContext.Provider value={stateValue}>
      <ProjectDispatchContext.Provider value={dispatch}>{children}</ProjectDispatchContext.Provider>
    </ProjectStateContext.Provider>
  );
};

export const useProjectState = (): ProjectState => {
  const context = useContext(ProjectStateContext);
  if (!context) {
    throw new Error("useProjectState must be used within a ProjectProvider");
  }
  return context;
};

export const useProjectDispatch = () => {
  const context = useContext(ProjectDispatchContext);
  if (!context) {
    throw new Error("useProjectDispatch must be used within a ProjectProvider");
  }
  return context;
};

export const useProjectActions = () => {
  const dispatch = useProjectDispatch();
  return useMemo(
    () => ({
      setProject: (project: Project) => dispatch({ type: "setProject", payload: project }),
      patchProject: (patch: ProjectPatch) => dispatch({ type: "patchProject", payload: patch }),
      resetProject: () => dispatch({ type: "reset" }),
    }),
    [dispatch]
  );
};

function getStoredProject(): Project | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    return zProject.parse(parsed);
  } catch (error) {
    console.warn("Ignoring stored draft project due to parse error", error);
    return null;
  }
}

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<U>
    : T[K] extends Record<string, unknown>
      ? DeepPartial<T[K]>
      : T[K];
};

function mergeDeep<T>(target: T, source: DeepPartial<T>): T {
  if (source === undefined) {
    return cloneValue(target);
  }

  if (Array.isArray(target)) {
    return Array.isArray(source) ? (source as T) : ([...target] as T);
  }

  if (isRecord(target) && isRecord(source)) {
    const result: Record<string, unknown> = { ...target };
    Object.entries(source).forEach(([key, value]) => {
      if (value === undefined) {
        return;
      }
      const current = result[key];
      if (Array.isArray(current) && Array.isArray(value)) {
        result[key] = value;
        return;
      }
      if (isRecord(current) && isRecord(value)) {
        result[key] = mergeDeep(current, value as never);
        return;
      }
      result[key] = value as unknown;
    });
    return result as T;
  }

  return (source as T) ?? target;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cloneValue<T>(value: T): T {
  if (Array.isArray(value)) {
    return [...value] as unknown as T;
  }
  if (isRecord(value)) {
    const result: Record<string, unknown> = { ...value };
    Object.keys(result).forEach(key => {
      const nested = result[key];
      if (isRecord(nested)) {
        result[key] = cloneValue(nested);
      }
      if (Array.isArray(nested)) {
        result[key] = [...nested];
      }
    });
    return result as T;
  }
  return value;
}

export { STORAGE_KEY };
