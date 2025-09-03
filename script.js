require([
  "esri/views/MapView",
  "esri/WebMap"
], (MapView, WebMap) => {
  const webmap = new WebMap({
    portalItem: {
      id: "43bcb7029aa44404a05de6f74dd7c9ea", 
    },
  });

  const view = new MapView({
    map: webmap,
    container: "viewDiv",
  });
});