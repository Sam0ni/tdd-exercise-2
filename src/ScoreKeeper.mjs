
export class ScoreKeeper {
    score;
    clearScores;

    constructor() {
        this.score = 0;
        this.clearScores = [40, 100, 300, 1200]
    }

    update(level, linesCleared) {
        let pointsRewarded = this.clearScores[linesCleared - 1] * (level+1);
        this.score += pointsRewarded;
    }

    getScore() {
        return this.score
    }
}