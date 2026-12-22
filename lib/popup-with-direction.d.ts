import * as L from "leaflet";
interface PopupWithDirectionOptions extends L.PopupOptions {
    offsetOfCenter?: L.Point;
    offset?: L.Point;
}
interface PopupWithDirection extends L.Popup {
    setOffsetOfCenter(point: L.Point): this;
}
interface PopupWithDirectionConstructor {
    new (options?: PopupWithDirectionOptions): PopupWithDirection;
}
export declare const PopupWithDirection: PopupWithDirectionConstructor;
export {};
//# sourceMappingURL=popup-with-direction.d.ts.map