const { buildSchema } = require('graphql');
const { graphqlHTTP } = require('express-graphql');

const { getCart, addToCart, updateCartItem, removeFromCart, toggleSelectItems, clearCart } = require('../services/cartService');

// GraphQL schema
const schema = buildSchema(`
  type CartItem {
    productId: ID!
    quantity: Int!
    selected: Boolean!
  }

  type Cart {
    id: ID
    userId: ID!
    items: [CartItem!]!
  }

  type Query {
    cart: Cart
  }

  type Mutation {
    addToCart(productId: ID!, quantity: Int!): Cart
    updateCartItem(productId: ID!, quantity: Int!): Cart
    removeFromCart(productId: ID!): Cart
    toggleSelectItems(productIds: [ID!]!, selected: Boolean!): Cart
    clearCart: Cart
  }
`);

// Helper to map mongoose cart -> plain object
const mapCart = (cart, userId) => {
  if (!cart) return { id: null, userId, items: [] };
  const items = (cart.items || []).map(i => ({
    productId: i.productId ? String(i.productId) : null,
    quantity: i.quantity || 0,
    selected: typeof i.selected === 'boolean' ? i.selected : true
  }));
  return { id: cart._id ? String(cart._id) : null, userId: String(userId), items };
};

const initGraphql = async (app, authMiddleware) => {
  // rootValue per-request so we can access req.user (set by authMiddleware)
  const rootFactory = (req, res) => ({
    // Query
    cart: async () => {
      if (!req.user || !req.user.id) throw new Error('Unauthorized');
      const cart = await getCart(req.user.id);
      return mapCart(cart, req.user.id);
    },

    // Mutations
    addToCart: async ({ productId, quantity }) => {
      if (!req.user || !req.user.id) throw new Error('Unauthorized');
      const cart = await addToCart(req.user.id, productId, quantity);
      return mapCart(cart, req.user.id);
    },

    updateCartItem: async ({ productId, quantity }) => {
      if (!req.user || !req.user.id) throw new Error('Unauthorized');
      const cart = await updateCartItem(req.user.id, productId, quantity);
      return mapCart(cart, req.user.id);
    },

    removeFromCart: async ({ productId }) => {
      if (!req.user || !req.user.id) throw new Error('Unauthorized');
      const cart = await removeFromCart(req.user.id, productId);
      return mapCart(cart, req.user.id);
    },

    toggleSelectItems: async ({ productIds, selected }) => {
      if (!req.user || !req.user.id) throw new Error('Unauthorized');
      const cart = await toggleSelectItems(req.user.id, productIds, selected);
      return mapCart(cart, req.user.id);
    },

    clearCart: async () => {
      if (!req.user || !req.user.id) throw new Error('Unauthorized');
      const cart = await clearCart(req.user.id);
      return mapCart(cart, req.user.id);
    }
  });

  // Mount route with authMiddleware before GraphQL
  app.use(
    '/v1/graphql',
    authMiddleware, // sets req.user or returns 401
    graphqlHTTP((req, res) => ({
      schema,
      rootValue: rootFactory(req, res),
      graphiql: true, // enable GraphiQL for development
      context: { req, res }
    }))
  );

  console.log('GraphQL endpoint ready at /v1/graphql (graphiql enabled)');
};

module.exports = initGraphql;
