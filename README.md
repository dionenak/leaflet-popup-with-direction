## Leaflet popup with direction: A Leaflet Plugin for popups with direction


This is a plugin for the Leaflet JavaScript Mapping Library. It's useful when you want popups to respond to the mouseover and mousemove events, but the behavior associated with autoPan is getting in your way.  You can use a pop-up, that is always visible,  based on a set center of the map, and have a proper direction (see [below](#about-positions) ).

This code is an slightly changed version of Rrose plugin, using additional features and modern javascript patterns. You can take a look at the original repo and the relevant [GitHub page](http://erictheise.github.com/rrose/) that shows two types of problems that Rrose and this package try to tackle.

### How to use

##### Css

You can either
- copy-paste the css file (`src/css/popup-with-direction.css`) to your local repository OR
- install the package through npm:
  ```shell

  npm install 'leaflet-popup-with-direction'
  ```
  and import the css: 
  ```javascript
  import 'leaflet-popup-with-direction/src/css/popup-with-direction.css';
  ```

##### Pop-up with direction
```javascript

...

onEachFeature: function(feature, layer) {
  layer.on("mouseover mousemove", function (e) {
    const popUp = new PopupWithDirection({
      offset: new L.Point(0, -10),
      closeButton: false,
      autoPan: false,
    })
      .setContent(feature.properties.name)
      .setLatLng(e.latlng)
      .setOffsetOfCenter(new L.Point(0, -127))
      .openOn(map);
  });
  layer.on("mouseout", function (e) {
    map.closePopup();
  });
}

...
```

 Note that, by default, the  value of offset is `new L.Point(0, -10)`.
 To understand the `offsetOfCenter` and `offset` options, please take a look at the documentation on the ts code.


### About positions

`this.options.position` is used throughout the class to refer to the direction in which the popup opens relative to the point. The ASCII diagram below shows that the possible values are opposite what you'd find on a compass rose.

```
   -------------------------
  | se         |         sw |
  |            |            |
  |            |            |
  |------------|------------|
  |            |            |
  |            |            |
  | ne         |         nw |
   -------------------------
```
