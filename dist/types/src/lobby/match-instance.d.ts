import React from 'react';
import type { LobbyAPI } from '../types';
export type MatchOpts = {
    numPlayers: number;
    matchID: string;
    playerID?: string;
};
type Match = {
    gameName: string;
    matchID: string;
    players: LobbyAPI.Match['players'];
};
type MatchInstanceProps = {
    match: Match;
    playerName: string;
    onClickJoin: (gameName: string, matchID: string, playerID: string) => void;
    onClickLeave: (gameName: string, matchID: string) => void;
    onClickPlay: (gameName: string, matchOpts: MatchOpts) => void;
};
declare class LobbyMatchInstance extends React.Component<MatchInstanceProps> {
    _createSeat: (player: {
        name?: string;
    }) => string;
    _createButtonJoin: (inst: Match, seatId: number) => React.JSX.Element;
    _createButtonLeave: (inst: Match) => React.JSX.Element;
    _createButtonPlay: (inst: Match, seatId: number) => React.JSX.Element;
    _createButtonSpectate: (inst: Match) => React.JSX.Element;
    _createInstanceButtons: (inst: Match) => React.JSX.Element;
    render(): React.JSX.Element;
}
export default LobbyMatchInstance;
