
import {
    createContext,
    useContext,
    useEffect,
    useReducer,
} from "react";

const CartContext = createContext(null);

const initialState = {
    items: [],
    appliedCoupon: null,
};

// Load persisted cart data
function getInitialState() {
    try {
        const savedCart = localStorage.getItem("soleform-cart");

        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);

            return {
                items: Array.isArray(parsedCart.items)
                    ? parsedCart.items
                    : [],
                appliedCoupon: parsedCart.appliedCoupon ?? null,
            };
        }
    } catch (error) {
        console.error("Unable to restore cart:", error);
    }

    return initialState;
}

function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_TO_CART": {
            const { product, size } = action.payload;

            const existingItem = state.items.find(
                (item) =>
                    item.id === product.id &&
                    item.size === size
            );

            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.id === product.id && item.size === size
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }

            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        ...product,
                        size,
                        quantity: 1,
                    },
                ],
            };
        }

        case "REMOVE_FROM_CART": {
            const { id, size } = action.payload;

            return {
                ...state,
                items: state.items.filter(
                    (item) => !(item.id === id && item.size === size)
                ),
            };
        }

        case "UPDATE_QUANTITY": {
            const { id, size, quantity } = action.payload;

            if (quantity <= 0) {
                return {
                    ...state,
                    items: state.items.filter(
                        (item) => !(item.id === id && item.size === size)
                    ),
                };
            }

            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === id && item.size === size
                        ? { ...item, quantity }
                        : item
                ),
            };
        }

        case "UPDATE_VARIANT": {
            const { id, oldSize, newSize } = action.payload;

            const currentItem = state.items.find(
                (item) => item.id === id && item.size === oldSize
            );

            if (!currentItem || !currentItem.sizes.includes(newSize)) {
                return state;
            }

            const existingItem = state.items.find(
                (item) => item.id === id && item.size === newSize
            );

            const updatedItems = existingItem
                ? state.items
                    .filter(
                        (item) => !(item.id === id && item.size === oldSize)
                    )
                    .map((item) =>
                        item.id === id && item.size === newSize
                            ? {
                                ...item,
                                quantity: item.quantity + currentItem.quantity,
                            }
                            : item
                    )
                : state.items.map((item) =>
                    item.id === id && item.size === oldSize
                        ? { ...item, size: newSize }
                        : item
                );

            return {
                ...state,
                items: updatedItems,
            };
        }

        case "APPLY_COUPON": {
            return {
                ...state,
                appliedCoupon: action.payload,
            };
        }

        case "REMOVE_COUPON": {
            return {
                ...state,
                appliedCoupon: null,
            };
        }

        case "CLEAR_CART":
            return {
                ...state,
                items: [],
                appliedCoupon: null,
            };

        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(
        cartReducer,
        initialState,
        getInitialState
    );

    // Persist cart whenever state changes
    useEffect(() => {
        try {
            localStorage.setItem(
                "soleform-cart",
                JSON.stringify(state)
            );
        } catch (error) {
            console.error("Unable to save cart:", error);
        }
    }, [state]);

    const itemCount = state.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const addToCart = (product, size) => {
        dispatch({
            type: "ADD_TO_CART",
            payload: { product, size },
        });
    };

    const removeFromCart = (id, size) => {
        dispatch({
            type: "REMOVE_FROM_CART",
            payload: { id, size },
        });
    };

    const updateQuantity = (id, size, quantity) => {
        dispatch({
            type: "UPDATE_QUANTITY",
            payload: { id, size, quantity },
        });
    };

    const updateVariant = (id, oldSize, newSize) => {
        dispatch({
            type: "UPDATE_VARIANT",
            payload: { id, oldSize, newSize },
        });
    };

    const applyCoupon = (coupon) => {
        dispatch({
            type: "APPLY_COUPON",
            payload: coupon,
        });
    };

    const removeCoupon = () => {
        dispatch({ type: "REMOVE_COUPON" });
    };

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

    return (
        <CartContext.Provider
            value={{
                items: state.items,
                appliedCoupon: state.appliedCoupon,
                itemCount,
                addToCart,
                removeFromCart,
                updateQuantity,
                updateVariant,
                applyCoupon,
                removeCoupon,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used inside CartProvider"
        );
    }

    return context;
}
