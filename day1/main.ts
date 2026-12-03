import { readFile } from 'node:fs';

type MapType = Map<number, number>;

readFile('input.txt', 'utf8', (err: unknown, data: string) => {
    if (err) throw err;
    const numbers: number[] = data.trim().split('\n').map(Number);
    const map: MapType = new Map();
    for (const id of numbers) {
        map.set(id, (map.get(id) ?? 0) + 1);
    }
    const sortedArrayDescending: [number, number][] = Array.from(map).sort((a, b) => b[1] - a[1]);
    const sortedArrayAscending: [number, number][] = Array.from(map).sort((a, b) => a[1] - b[1]);

    const top3: number[] = sortedArrayDescending.slice(0, 3).map(([key]) => key)
    const least3: number[] = sortedArrayAscending.slice(0, 3).map(([key]) => key)

    console.log(top3[0] * top3[1] * top3[2]);
    console.log(least3[0] * least3[1] * least3[2]);
});