'use strict';

const PROGRAM_NAMES = {
    EL: 'Elektroteknik',
    ES: 'Energisystem',
    INDEK: 'Industriell ekonomi',
    IT: 'Informationsteknologi',
    KEM: 'Kemiteknik',
    MVT: 'Miljö- och vattenteknik',
    MB: 'Molekylär bioteknik',
    STS: 'System i teknik och samhälle',
    TF: 'Teknisk fysik',
    TM: 'Teknisk matematik',
    TFM: 'Teknisk fysik med materialvetenskap'
};

const PROGRAM_CODES = Object.keys(PROGRAM_NAMES);

/**
 * räknar ut rummets "kahoot-fördelning" i procent utifrån alla deltagares poäng.
 */

function calculateRoomDistribution(participantScoresList = [], totalSwipes = 0) {
    const totals = {};
    const firstPlaceVotes = {};

    for (const code of PROGRAM_CODES) {
        totals[code] = 0;
        firstPlaceVotes[code] = 0;
    }

    for ( const scores of participantScoresList) {
        if (!scores || typeof scores !== 'object') continue;

        let bestCode = null;
        let bestScore = -Infinity;

        for (const code of PROGRAM_CODES) {
            const value = Number(scores[code]) || 0;
            if (value > 0) {
                totals[code] += value;
            }
            if (value > bestScore) {
                bestScore = value;
                bestCode = code;
            }
        }

        if (bestCode && bestScore > 0) {
            firstPlaceVotes[bestCode] += 1;
        }
    }

    const grandTotal = PROGRAM_CODES.reduce((sum, code) => sum + totals[code], 0);

    const standings = PROGRAM_CODES.map(code => {
        const percent = grandTotal > 0 ? Math.round((totals[code] / grandTotal) * 100) : 0;
        return {
            code,
            name: PROGRAM_NAMES[code],
            percent,
            firstPlaceVotes: firstPlaceVotes[code]
        };
    });

    standings.sort((a, b) => b.percent - a.percent || b.firstPlaceVotes - a.firstPlaceVotes);

    const chartLabels = standings.map(item => item.name);
    const chartData = {};
    for (const item of standings) {
        chartData[item.name] = item.percent;
    }

    return {
        activeParticipants: participantScoresList.length,
        totalSwipes,
        leader: grandTotal > 0 ? standings[0] : null,
        standings,
        chartLabels,
        chartData
    };
}

export { PROGRAM_NAMES, PROGRAM_CODES, calculateRoomDistribution };