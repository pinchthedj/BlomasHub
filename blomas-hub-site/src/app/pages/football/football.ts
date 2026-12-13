import { Component } from '@angular/core';
import { PLAYERS, TEAMS, Team } from './football.data';

@Component({
  selector: 'app-football',
  imports: [],
  templateUrl: './football.html',
  styleUrl: './football.scss',
})
export class Football {
  players = PLAYERS;
  points = (t: Team) => t.won * 3 + t.drawn;
  table = [...TEAMS].sort(
    (a, b) => this.points(b) - this.points(a) || b.goalDifference - a.goalDifference
  );
  topScorer = [...PLAYERS].sort((a, b) => b.goals - a.goals)[0];
}
