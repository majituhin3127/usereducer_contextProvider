// cartReducer.js

export const initialState = {
    items: [],
  };
  
  export const cartReducer = (state, action) => {
    switch (action.type) {
      case "ADD_ITEM": {
        const existingItem = state.items.find(
          item => item.id === action.payload.id
        );
  
        if (existingItem) {
          return {
            ...state,
            items: state.items.map(item =>
              item.id === action.payload.id
                ? { ...item, qty: item.qty + 1 }
                : item
            ),
          };
        }
  
        return {
          ...state,
          items: [...state.items, { ...action.payload, qty: 1 }],
        };
      }
  
      case "REMOVE_ITEM":
        return {
          ...state,
          items: state.items.filter(item => item.id !== action.payload.id),
        };
  
      case "INCREASE_QTY":
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, qty: item.qty + 1 }
              : item
          ),
        };
  
      case "DECREASE_QTY":
        return {
          ...state,
          items: state.items
            .map(item =>
              item.id === action.payload.id
                ? { ...item, qty: item.qty - 1 }
                : item
            )
            .filter(item => item.qty > 0),
        };
  
      default:
        return state;
    }
  };
  