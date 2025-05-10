import { makeAutoObservable } from "mobx";

class ScanStore {

    count = 1;

    constructor() {
        makeAutoObservable(this);
    }

    increment() {
        this.count++;
    }

    decrement() {
        this.count--;
    }
}

export const scanStore = new ScanStore();