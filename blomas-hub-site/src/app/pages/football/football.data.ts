export interface Player {
    number: number;
    name: string;
    position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
    image: string;
    goals: number;
    assists: number;
}

export interface Team {
    name: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalDifference: number;
}

export const PLAYERS: Player[] = [
    { number: 9, name: 'The Chef', position: 'Forward', image: 'players/player1.jpeg', goals: 99, assists: 12 },
    { number: 6, name: 'Molefe', position: 'Midfielder', image: 'players/player2.jpeg', goals: 12, assists: 4 },
    { number: 5, name: 'Decko', position: 'Midfielder', image: 'players/player3.jpeg', goals: 6, assists: 10 },
    { number: 4, name: 'Maite', position: 'Defender', image: 'players/player4.jpeg', goals: 3, assists: 16 },
    { number: 1, name: 'Flavour', position: 'Goalkeeper', image: 'players/player5.jpeg', goals: 3, assists: 2 },
];

export const TEAMS: Team[] = [
    { name: 'Team A', played: 10, won: 4, drawn: 3, lost: 3, goalDifference: 2 },
    { name: 'Team B', played: 10, won: 7, drawn: 1, lost: 2, goalDifference: 12 },
    { name: 'Team C', played: 10, won: 2, drawn: 2, lost: 6, goalDifference: -9 },
    { name: 'Team D', played: 10, won: 5, drawn: 4, lost: 1, goalDifference: 8 },
    { name: 'Team E', played: 10, won: 3, drawn: 1, lost: 6, goalDifference: -5 },
];