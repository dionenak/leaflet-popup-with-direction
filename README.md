## Leaflet popup with direction: A Leaflet Plugin for popups with direction

### What it does

Rrose is a plugin for the Leaflet JavaScript Mapping Library. It's useful when you want popups to respond to the mouseover and mousemove events, but the behavior associated with autoPan is getting in your way.  You can use a pop-up, that is always visible,  based on a set center of the map, and have a proper direction (see [below](#about-positions) )
<!-- The [GitHub page](http://erictheise.github.com/rrose/) shows two types of problems and how Rrose remedies them. Additionally, the popup opens in a direction that is -->

### How to use it

In your project, drop `leaflet.rrose-src.js` alongside `leaflet-src.js`, `leaflet.rrose.css` alongside `leaflet.css`. You can also install Rrose via [bower](http://bower.io/). Then, instead of instantiating a new `L.Popup` object, instantiate a new `L.Rrose` object:


```javascript
...

onEachFeature: function(feature,layer){
  layer.on('mouseover mousemove', function(e){
    var hover_bubble = new L.Rrose({ offset: new L.Point(0,-10), closeButton: false, autoPan: false })
      .setContent(feature.properties.name)
      .setLatLng(e.latlng)
      .openOn(rrose_map);
  });
  layer.on('mouseout', function(e){ rrose_map.closePopup() });
}

...
```

### About positions {#about-positions}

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

