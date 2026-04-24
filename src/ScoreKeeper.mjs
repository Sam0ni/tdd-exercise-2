
export class ScoreKeeper {
    score;
    clearScores;
    level;

    constructor() {
        this.score = 0;
        this.clearScores = [40, 100, 300, 1200]
        this.level = 1
    }

    update(level, linesCleared) {
        let pointsRewarded = this.clearScores[linesCleared - 1] * (level+1);
        this.score += pointsRewarded;
        this.level = level + 1
    }

    getScore() {
        return this.score
    }
}