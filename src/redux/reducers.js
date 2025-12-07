import { LOGIN, LOGOUT } from "./actions";

const initialState = {
  user: null,
  isAuthenticated: false,
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };
    case LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };
    default:
      return state;
  }
}
export default reducer;
