interface BallonI {
    id: number
    isPublic: boolean
}

/**
 * @description имитация fetch. возвращает количество шариков
 * @param {Number} id ID шарика по цвету
 * @returns {Number} количество шариков
 * @example const res = await fetchBallonAmount(202);
 */
async function fetchBallonAmount(id: BallonI['id']): Promise<number> {
	const RANDOM_TIMEOUT: number = Math.ceil(Math.random() * 10000); // 1-9 секунд
	const RANDOM_AMOUNT: number = Math.ceil(Math.random() * id); // случайное число

	return new Promise(resolve => setTimeout(() => resolve(RANDOM_AMOUNT), RANDOM_TIMEOUT));
}

// данные о шариках
const BALLONS: { [key: string]: BallonI } = {
	red: {
		id: 202,
		isPublic: true,
	},
	blue: {
		id: 356,
		isPublic: false,
	},
	yellow: {
		id: 451,
		isPublic: false,
	},
	black: {
		id: 35,
		isPublic: true,
	},
	green: {
		id: 191,
		isPublic: true,
	},
	white: {
		id: 911,
		isPublic: true,
	},
};

// Ваш код здесь

// Решение: получить все публичные шарики, запросить их количество и суммировать
(async function getPublicBallonsTotal() {
	try {
		const publicKeys = Object.keys(BALLONS).filter(key => BALLONS[key].isPublic);
		const promises = publicKeys.map(key => fetchBallonAmount(BALLONS[key].id));
		const amounts = await Promise.all(promises);
		const total = amounts.reduce((sum, val) => sum + val, 0);
		// выводим результат в консоль
		console.log('Total public ballons:', total);
	} catch (err) {
		console.error(err);
	}
})();
