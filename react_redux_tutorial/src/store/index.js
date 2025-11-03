import { legacy_createStore as createStore } from 'redux';

const reducerFunction = (state = { counter: 0 }, action) => {
    if (action.type === 'INCREMENT') {
        return { counter: state.counter + 1 };
    } else if (action.type === 'DECREMENT') {
        return { counter: state.counter - 1 };
    } else if (action.type === 'ADD_FIVE') {
        return { counter: state.counter + action.payload };
    }
    else if (action.type === 'RESET') {
        return { counter: 0 };
    }
    return state;
};

const store = createStore(reducerFunction);

export default store;
