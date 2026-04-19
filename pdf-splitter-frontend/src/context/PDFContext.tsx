import React, { createContext, useReducer, Dispatch } from 'react';

interface State {
  pdfFile: File | null;
  selectedPages: number[];
}

type Action =
  | { type: 'SET_PDF_FILE'; payload: File | null }
  | { type: 'TOGGLE_PAGE_SELECTION'; payload: number };

const initialState: State = {
  pdfFile: null,
  selectedPages: [],
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'SET_PDF_FILE':
      return { ...state, pdfFile: action.payload, selectedPages: [] };
    case 'TOGGLE_PAGE_SELECTION':
      const page = action.payload;
      const selectedPages = state.selectedPages.includes(page)
        ? state.selectedPages.filter((p) => p !== page)
        : [...state.selectedPages, page];
      return { ...state, selectedPages };
    default:
      return state;
  }
};

export const PDFContext = createContext<{
  state: State;
  dispatch: Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

export const PDFProvider: React.FC = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <PDFContext.Provider value={{ state, dispatch }}>
      {children}
    </PDFContext.Provider>
  );
};
