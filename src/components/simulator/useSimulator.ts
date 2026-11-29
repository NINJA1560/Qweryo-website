import { useReducer } from 'react';
import {
  draftSuggestions,
  initialPosts,
  LOW_STOCK_UNITS,
  PRICE_RULES,
  type BlogCategory,
  type BlogPost,
  type Device,
  type Mode,
  type StockStatus,
} from './simulatorData';

export interface SimulatorState {
  device: Device;
  mode: Mode;
  price: number;
  sale: boolean;
  stock: StockStatus;
  /** Remaining units while the product is flagged as "last units". */
  unitsLeft: number;
  ordersToday: number;
  revenueToday: number;
  nextOrderId: number;
  posts: BlogPost[];
  nextPostId: number;
  draftTitle: string;
  draftCategory: BlogCategory;
  draftIndex: number;
  viewsToday: number;
  comments: number;
  /** Bumps on every change that reaches the live site (drives the sync indicator). */
  revision: number;
}

export type SimulatorAction =
  | { type: 'setDevice'; device: Device }
  | { type: 'setMode'; mode: Mode }
  | { type: 'adjustPrice'; delta: number }
  | { type: 'setSale'; value: boolean }
  | { type: 'setStock'; value: StockStatus }
  | { type: 'recordOrder'; amount: number }
  | { type: 'setDraftTitle'; title: string }
  | { type: 'setDraftCategory'; category: BlogCategory }
  | { type: 'publishPost'; views: number }
  | { type: 'recordComment' };

const MAX_POSTS = 4;

function createInitialState(device: Device): SimulatorState {
  return {
    device,
    mode: 'store',
    price: PRICE_RULES.initial,
    sale: false,
    stock: 'in',
    unitsLeft: LOW_STOCK_UNITS,
    ordersToday: 12,
    revenueToday: 12 * PRICE_RULES.initial,
    nextOrderId: 1043,
    posts: initialPosts,
    nextPostId: 3,
    draftTitle: draftSuggestions[0],
    draftCategory: 'guides',
    draftIndex: 0,
    viewsToday: 1284,
    comments: 18,
    revision: 0,
  };
}

function reducer(state: SimulatorState, action: SimulatorAction): SimulatorState {
  switch (action.type) {
    case 'setDevice':
      return { ...state, device: action.device };
    case 'setMode':
      return { ...state, mode: action.mode };
    case 'adjustPrice': {
      const price = Math.min(PRICE_RULES.max, Math.max(PRICE_RULES.min, state.price + action.delta));
      if (price === state.price) return state;
      return { ...state, price, revision: state.revision + 1 };
    }
    case 'setSale':
      return { ...state, sale: action.value, revision: state.revision + 1 };
    case 'setStock':
      if (action.value === state.stock) return state;
      return { ...state, stock: action.value, unitsLeft: LOW_STOCK_UNITS, revision: state.revision + 1 };
    case 'recordOrder':
      return {
        ...state,
        ordersToday: state.ordersToday + 1,
        revenueToday: state.revenueToday + action.amount,
        nextOrderId: state.nextOrderId + 1,
        unitsLeft: state.stock === 'low' ? Math.max(1, state.unitsLeft - 1) : state.unitsLeft,
        revision: state.revision + 1,
      };
    case 'setDraftTitle':
      return { ...state, draftTitle: action.title };
    case 'setDraftCategory':
      return { ...state, draftCategory: action.category };
    case 'publishPost': {
      const title = state.draftTitle.trim();
      if (!title) return state;
      const post: BlogPost = {
        id: state.nextPostId,
        title,
        category: state.draftCategory,
        publishedLabel: 'עכשיו',
        fresh: true,
      };
      const previous = state.posts.map((item) => ({ ...item, fresh: false }));
      const draftIndex = (state.draftIndex + 1) % draftSuggestions.length;
      return {
        ...state,
        posts: [post, ...previous].slice(0, MAX_POSTS),
        nextPostId: state.nextPostId + 1,
        draftIndex,
        draftTitle: draftSuggestions[draftIndex],
        viewsToday: state.viewsToday + action.views,
        revision: state.revision + 1,
      };
    }
    case 'recordComment':
      return { ...state, comments: state.comments + 1, revision: state.revision + 1 };
  }
}

export function useSimulator(initialDevice: Device) {
  return useReducer(reducer, initialDevice, createInitialState);
}
