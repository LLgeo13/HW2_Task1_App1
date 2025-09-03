require([
  "esri/views/MapView",
  "esri/WebMap"
], function(MapView, WebMap) {
  var webmap = new WebMap({
    portalItem: {
      id: "43bcb7029aa44404a05de6f74dd7c9ea", 
    },
  });

  var view = new MapView({
    map: webmap,
    container: "viewDiv",
  });
});
