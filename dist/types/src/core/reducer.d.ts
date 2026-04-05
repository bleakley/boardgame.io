/// <reference types="ts-toolbelt" />
import type { Dispatch } from 'redux';
import type { ActionShape, Game, LogEntry, State, Store, TransientMetadata, TransientState } from '../types';
/**
 * Middleware for processing TransientState associated with the reducer
 * returned by CreateGameReducer.
 * This should pretty much be used everywhere you want realistic state
 * transitions and error handling.
 */
export declare const TransientHandlingMiddleware: (store: Store) => (next: Dispatch<ActionShape.Any>) => (action: ActionShape.Any) => {
    type: "MAKE_MOVE";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    type: "GAME_EVENT";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    type: "UNDO";
    payload: import("Object/Omit")._Omit<{
        type: any;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    type: "REDO";
    payload: import("Object/Omit")._Omit<{
        type: any;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    type: "SYNC";
    state: State<any>;
    log: LogEntry[];
    initialState: State<any>;
    clientOnly: true;
} | {
    type: "UPDATE";
    state: State<any>;
    deltalog: LogEntry[];
    clientOnly: true;
} | {
    type: "PATCH";
    prevStateID: number;
    stateID: number;
    patch: import("rfc6902").Operation[];
    deltalog: LogEntry[];
    clientOnly: true;
} | {
    type: "RESET";
    state: State<any>;
    clientOnly: true;
} | {
    type: "PLUGIN";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    type: "STRIP_TRANSIENTS";
} | {
    transients: TransientMetadata;
    type: "MAKE_MOVE";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    transients: TransientMetadata;
    type: "GAME_EVENT";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    transients: TransientMetadata;
    type: "UNDO";
    payload: import("Object/Omit")._Omit<{
        type: any;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    transients: TransientMetadata;
    type: "REDO";
    payload: import("Object/Omit")._Omit<{
        type: any;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    transients: TransientMetadata;
    type: "GAME_EVENT";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
    automatic: boolean;
} | {
    transients: TransientMetadata;
    type: "SYNC";
    state: State<any>;
    log: LogEntry[];
    initialState: State<any>;
    clientOnly: true;
} | {
    transients: TransientMetadata;
    type: "UPDATE";
    state: State<any>;
    deltalog: LogEntry[];
    clientOnly: true;
} | {
    transients: TransientMetadata;
    type: "PATCH";
    prevStateID: number;
    stateID: number;
    patch: import("rfc6902").Operation[];
    deltalog: LogEntry[];
    clientOnly: true;
} | {
    transients: TransientMetadata;
    type: "RESET";
    state: State<any>;
    clientOnly: true;
} | {
    transients: TransientMetadata;
    type: "PLUGIN";
    payload: import("Object/Omit")._Omit<{
        type: string;
        args: any;
        playerID: string;
        credentials: string;
    }, "credentials">;
} | {
    transients: TransientMetadata;
    type: "STRIP_TRANSIENTS";
};
/**
 * CreateGameReducer
 *
 * Creates the main game state reducer.
 */
export declare function CreateGameReducer({ game, isClient, }: {
    game: Game;
    isClient?: boolean;
}): (stateWithTransients: TransientState | null, action: ActionShape.Any) => TransientState;
