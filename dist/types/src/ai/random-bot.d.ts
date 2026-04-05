/// <reference types="ts-toolbelt" />
import { Bot } from './bot';
import type { Ctx, PlayerID } from '../types';
/**
 * Bot that picks a move at random.
 */
export declare class RandomBot extends Bot {
    play({ G, ctx }: {
        G: any;
        ctx: Ctx;
    }, playerID: PlayerID): Promise<{
        action: {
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
        };
    }>;
}
