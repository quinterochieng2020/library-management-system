import { createContext, useContext, useEffect, useReducer } from "react";

export const STORAGE_KEY = "readingList";

export const ADD_BOOK = "ADD_BOOK";
export const REMOVE_BOOK = "REMOVE_BOOK";
export const CLEAR_LIST = "CLEAR_LIST";
export const MERGE_BOOKS = "MERGE_BOOKS"; // stretch: merge guest list on login

const ReadingListContext = createContext(null);

// Restore from localStorage; fall back to an empty list if missing/corrupt.
function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function readingListReducer(state, action) {
  switch (action.type) {
    case ADD_BOOK: {
      const book = action.payload;
      if (!book || state.some((b) => b.id === book.id)) return state; // no duplicates
      return [...state, book];
    }
    case REMOVE_BOOK:
      return state.filter((b) => b.id !== action.payload); // payload = book id
    case CLEAR_LIST:
      return [];
    case MERGE_BOOKS: {
      const existing = new Set(state.map((b) => b.id));
      return [...state, ...action.payload.filter((b) => !existing.has(b.id))];
    }
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, undefined, loadInitialState);

  // Persist on every change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [readingList]);

  const value = {
    readingList,
    count: readingList.length,
    addBook: (book) => dispatch({ type: ADD_BOOK, payload: book }),
    removeBook: (id) => dispatch({ type: REMOVE_BOOK, payload: id }),
    clearList: () => dispatch({ type: CLEAR_LIST }),
    mergeBooks: (books) => dispatch({ type: MERGE_BOOKS, payload: books }),
  };

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>;
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) throw new Error("useReadingList must be used inside <ReadingListProvider>");
  return ctx;
}
