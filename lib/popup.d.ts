import { Point, Popup, type PopupOptions } from "leaflet";
interface PopupWithDirectionOptions extends PopupOptions {
    offsetOfCenter?: Point;
    offset?: Point;
}
interface PopupWithDirection extends Popup {
    setOffsetOfCenter(point: Point): this;
}
interface PopupWithDirectionConstructor {
    new (options?: PopupWithDirectionOptions): PopupWithDirection;
}
export declare const PopupWithDirection: PopupWithDirectionConstructor;
export {};
//# sourceMappingURL=popup.d.ts.map