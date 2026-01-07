var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_PEDURUNGAN_0 = new ol.format.GeoJSON();
var features_PEDURUNGAN_0 = format_PEDURUNGAN_0.readFeatures(json_PEDURUNGAN_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PEDURUNGAN_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_PEDURUNGAN_0.addFeatures(features_PEDURUNGAN_0);var lyr_PEDURUNGAN_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_PEDURUNGAN_0, 
                style: style_PEDURUNGAN_0,
    title: 'PEDURUNGAN<br />\
    <img src="styles/legend/PEDURUNGAN_0_0.png" />  6 - 22 (Kategori Rendah)<br />\
    <img src="styles/legend/PEDURUNGAN_0_1.png" />  22 - 39 (Kategori Sedang)<br />\
    <img src="styles/legend/PEDURUNGAN_0_2.png" />  39 - 55 (Kategori Tinggi)<br />'
        });var format_SLB_1 = new ol.format.GeoJSON();
var features_SLB_1 = format_SLB_1.readFeatures(json_SLB_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SLB_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_SLB_1.addFeatures(features_SLB_1);var lyr_SLB_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_SLB_1, 
                style: style_SLB_1,
                title: '<img src="styles/legend/SLB_1.png" /> SLB'
            });

lyr_PEDURUNGAN_0.setVisible(true);lyr_SLB_1.setVisible(true);
var layersList = [baseLayer,lyr_PEDURUNGAN_0,lyr_SLB_1];
lyr_PEDURUNGAN_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'Fisik': 'Fisik', 'Netra': 'Netra', 'Rungu': 'Rungu', 'Mental': 'Mental', 'FM': 'FM', 'Lainnya': 'Lainnya', 'Total': 'Total', });
lyr_SLB_1.set('fieldAliases', {'Sekolah': 'Sekolah', });
lyr_PEDURUNGAN_0.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'Fisik': 'TextEdit', 'Netra': 'TextEdit', 'Rungu': 'TextEdit', 'Mental': 'TextEdit', 'FM': 'TextEdit', 'Lainnya': 'TextEdit', 'Total': 'TextEdit', });
lyr_SLB_1.set('fieldImages', {'Sekolah': 'TextEdit', });
lyr_PEDURUNGAN_0.set('fieldLabels', {'WADMKC': 'inline label', 'WADMKD': 'inline label', 'Fisik': 'inline label', 'Netra': 'inline label', 'Rungu': 'inline label', 'Mental': 'inline label', 'FM': 'inline label', 'Lainnya': 'inline label', 'Total': 'no label', });
lyr_SLB_1.set('fieldLabels', {'Sekolah': 'no label', });
lyr_SLB_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});