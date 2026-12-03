import { readFile } from 'node:fs';

type MapType = Map<number, number>;

readFile('input.txt', 'utf8', (err: unknown, data: string) => {
    if (err) throw err;
    const numbers: number[] = data.trim().split('\n').map(Number);
    const map: MapType = new Map();
    for (const id of numbers) {
        map.set(id, (map.get(id) ?? 0) + 1);
    }
    const sortedArray: [number, number][] = Array.from(map).sort((a, b) => b[1] - a[1]);

    const top3: number[] = sortedArray.slice(0, 3).map(([key]) => key)
    const least3: number[] = sortedArray.slice(-3).map(([key]) => key)

    const multiplyElements = (arr: number[]) => console.log(arr.reduce((acc, curr) => acc * curr));

    multiplyElements(top3);
    multiplyElements(least3);
});