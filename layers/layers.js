var wms_layers = [];

var format_Sungai_0 = new ol.format.GeoJSON();
var features_Sungai_0 = format_Sungai_0.readFeatures(json_Sungai_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_0.addFeatures(features_Sungai_0);
var lyr_Sungai_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_0, 
                style: style_Sungai_0,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_0.png" /> Sungai'
            });
var format_Jalan_1 = new ol.format.GeoJSON();
var features_Jalan_1 = format_Jalan_1.readFeatures(json_Jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_1.addFeatures(features_Jalan_1);
var lyr_Jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_1, 
                style: style_Jalan_1,
                popuplayertitle: 'Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jalan_1.png" /> Jalan'
            });
var format_NormalizedDifferenceVegetationIndex_2 = new ol.format.GeoJSON();
var features_NormalizedDifferenceVegetationIndex_2 = format_NormalizedDifferenceVegetationIndex_2.readFeatures(json_NormalizedDifferenceVegetationIndex_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NormalizedDifferenceVegetationIndex_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NormalizedDifferenceVegetationIndex_2.addFeatures(features_NormalizedDifferenceVegetationIndex_2);
var lyr_NormalizedDifferenceVegetationIndex_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NormalizedDifferenceVegetationIndex_2, 
                style: style_NormalizedDifferenceVegetationIndex_2,
                popuplayertitle: 'Normalized Difference Vegetation Index',
                interactive: true,
    title: 'Normalized Difference Vegetation Index<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_0.png" /> 1 - 1<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_1.png" /> 1 - 2<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_2.png" /> 2 - 3<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_3.png" /> 3 - 4<br />\
    <img src="styles/legend/NormalizedDifferenceVegetationIndex_2_4.png" /> 4 - 6<br />' });
var format_NormalizedDifferenceBuiltupIndex_3 = new ol.format.GeoJSON();
var features_NormalizedDifferenceBuiltupIndex_3 = format_NormalizedDifferenceBuiltupIndex_3.readFeatures(json_NormalizedDifferenceBuiltupIndex_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NormalizedDifferenceBuiltupIndex_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NormalizedDifferenceBuiltupIndex_3.addFeatures(features_NormalizedDifferenceBuiltupIndex_3);
var lyr_NormalizedDifferenceBuiltupIndex_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NormalizedDifferenceBuiltupIndex_3, 
                style: style_NormalizedDifferenceBuiltupIndex_3,
                popuplayertitle: 'Normalized Difference Built-up Index',
                interactive: true,
    title: 'Normalized Difference Built-up Index<br />\
    <img src="styles/legend/NormalizedDifferenceBuiltupIndex_3_0.png" /> 1 - 1<br />\
    <img src="styles/legend/NormalizedDifferenceBuiltupIndex_3_1.png" /> 1 - 2<br />\
    <img src="styles/legend/NormalizedDifferenceBuiltupIndex_3_2.png" /> 2 - 2<br />\
    <img src="styles/legend/NormalizedDifferenceBuiltupIndex_3_3.png" /> 2 - 3<br />\
    <img src="styles/legend/NormalizedDifferenceBuiltupIndex_3_4.png" /> 3 - 4<br />' });
var format_LandSurfaceTemperature_4 = new ol.format.GeoJSON();
var features_LandSurfaceTemperature_4 = format_LandSurfaceTemperature_4.readFeatures(json_LandSurfaceTemperature_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LandSurfaceTemperature_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LandSurfaceTemperature_4.addFeatures(features_LandSurfaceTemperature_4);
var lyr_LandSurfaceTemperature_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LandSurfaceTemperature_4, 
                style: style_LandSurfaceTemperature_4,
                popuplayertitle: 'Land Surface Temperature',
                interactive: true,
    title: 'Land Surface Temperature<br />\
    <img src="styles/legend/LandSurfaceTemperature_4_0.png" /> 1 - 1<br />\
    <img src="styles/legend/LandSurfaceTemperature_4_1.png" /> 1 - 2<br />\
    <img src="styles/legend/LandSurfaceTemperature_4_2.png" /> 2 - 3<br />\
    <img src="styles/legend/LandSurfaceTemperature_4_3.png" /> 3 - 4<br />\
    <img src="styles/legend/LandSurfaceTemperature_4_4.png" /> 4 - 5<br />' });
var format_UrbanHeatIsland_5 = new ol.format.GeoJSON();
var features_UrbanHeatIsland_5 = format_UrbanHeatIsland_5.readFeatures(json_UrbanHeatIsland_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UrbanHeatIsland_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UrbanHeatIsland_5.addFeatures(features_UrbanHeatIsland_5);
var lyr_UrbanHeatIsland_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UrbanHeatIsland_5, 
                style: style_UrbanHeatIsland_5,
                popuplayertitle: 'Urban Heat Island',
                interactive: true,
    title: 'Urban Heat Island<br />\
    <img src="styles/legend/UrbanHeatIsland_5_0.png" /> 1 - 1<br />\
    <img src="styles/legend/UrbanHeatIsland_5_1.png" /> 1 - 2<br />\
    <img src="styles/legend/UrbanHeatIsland_5_2.png" /> 2 - 3<br />\
    <img src="styles/legend/UrbanHeatIsland_5_3.png" /> 3 - 4<br />\
    <img src="styles/legend/UrbanHeatIsland_5_4.png" /> 4 - 5<br />' });
var format_BatasKelurahanKotaMalang_6 = new ol.format.GeoJSON();
var features_BatasKelurahanKotaMalang_6 = format_BatasKelurahanKotaMalang_6.readFeatures(json_BatasKelurahanKotaMalang_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKelurahanKotaMalang_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKelurahanKotaMalang_6.addFeatures(features_BatasKelurahanKotaMalang_6);
var lyr_BatasKelurahanKotaMalang_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKelurahanKotaMalang_6, 
                style: style_BatasKelurahanKotaMalang_6,
                popuplayertitle: 'Batas Kelurahan Kota Malang',
                interactive: true,
                title: '<img src="styles/legend/BatasKelurahanKotaMalang_6.png" /> Batas Kelurahan Kota Malang'
            });
var format_BatasKecamatanKotaMalang_7 = new ol.format.GeoJSON();
var features_BatasKecamatanKotaMalang_7 = format_BatasKecamatanKotaMalang_7.readFeatures(json_BatasKecamatanKotaMalang_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatanKotaMalang_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatanKotaMalang_7.addFeatures(features_BatasKecamatanKotaMalang_7);
var lyr_BatasKecamatanKotaMalang_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatanKotaMalang_7, 
                style: style_BatasKecamatanKotaMalang_7,
                popuplayertitle: 'Batas Kecamatan Kota Malang',
                interactive: true,
                title: '<img src="styles/legend/BatasKecamatanKotaMalang_7.png" /> Batas Kecamatan Kota Malang'
            });

lyr_Sungai_0.setVisible(true);lyr_Jalan_1.setVisible(true);lyr_NormalizedDifferenceVegetationIndex_2.setVisible(true);lyr_NormalizedDifferenceBuiltupIndex_3.setVisible(true);lyr_LandSurfaceTemperature_4.setVisible(true);lyr_UrbanHeatIsland_5.setVisible(true);lyr_BatasKelurahanKotaMalang_6.setVisible(true);lyr_BatasKecamatanKotaMalang_7.setVisible(true);
var layersList = [lyr_Sungai_0,lyr_Jalan_1,lyr_NormalizedDifferenceVegetationIndex_2,lyr_NormalizedDifferenceBuiltupIndex_3,lyr_LandSurfaceTemperature_4,lyr_UrbanHeatIsland_5,lyr_BatasKelurahanKotaMalang_6,lyr_BatasKecamatanKotaMalang_7];
lyr_Sungai_0.set('fieldAliases', {'Sumber': 'Sumber', 'Tahun': 'Tahun', 'GL': 'GL', 'Tutupan_1': 'Tutupan_1', 'Luas_Ha': 'Luas_Ha', });
lyr_Jalan_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nama_Jalan': 'Nama_Jalan', 'Fungsi': 'Fungsi', 'Sumber': 'Sumber', 'Jenis': 'Jenis', 'Shape_Leng': 'Shape_Leng', });
lyr_NormalizedDifferenceVegetationIndex_2.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', });
lyr_NormalizedDifferenceBuiltupIndex_3.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', });
lyr_LandSurfaceTemperature_4.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', });
lyr_UrbanHeatIsland_5.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', });
lyr_BatasKelurahanKotaMalang_6.set('fieldAliases', {'KELURAHAN': 'KELURAHAN', 'KECAMATAN': 'KECAMATAN', });
lyr_BatasKecamatanKotaMalang_7.set('fieldAliases', {'Id': 'Id', 'Kecamatan': 'Kecamatan', 'Luas': 'Luas', });
lyr_Sungai_0.set('fieldImages', {'Sumber': 'TextEdit', 'Tahun': 'TextEdit', 'GL': 'TextEdit', 'Tutupan_1': 'TextEdit', 'Luas_Ha': 'TextEdit', });
lyr_Jalan_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Nama_Jalan': 'TextEdit', 'Fungsi': 'TextEdit', 'Sumber': 'TextEdit', 'Jenis': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_NormalizedDifferenceVegetationIndex_2.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', });
lyr_NormalizedDifferenceBuiltupIndex_3.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', });
lyr_LandSurfaceTemperature_4.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', });
lyr_UrbanHeatIsland_5.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', });
lyr_BatasKelurahanKotaMalang_6.set('fieldImages', {'KELURAHAN': 'TextEdit', 'KECAMATAN': 'TextEdit', });
lyr_BatasKecamatanKotaMalang_7.set('fieldImages', {'Id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Luas': 'TextEdit', });
lyr_Sungai_0.set('fieldLabels', {'Sumber': 'hidden field', 'Tahun': 'hidden field', 'GL': 'hidden field', 'Tutupan_1': 'no label', 'Luas_Ha': 'hidden field', });
lyr_Jalan_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Nama_Jalan': 'no label', 'Fungsi': 'no label', 'Sumber': 'hidden field', 'Jenis': 'hidden field', 'Shape_Leng': 'hidden field', });
lyr_NormalizedDifferenceVegetationIndex_2.set('fieldLabels', {'Id': 'hidden field', 'gridcode': 'no label', });
lyr_NormalizedDifferenceBuiltupIndex_3.set('fieldLabels', {'Id': 'hidden field', 'gridcode': 'no label', });
lyr_LandSurfaceTemperature_4.set('fieldLabels', {'Id': 'hidden field', 'gridcode': 'no label', });
lyr_UrbanHeatIsland_5.set('fieldLabels', {'Id': 'hidden field', 'gridcode': 'no label', });
lyr_BatasKelurahanKotaMalang_6.set('fieldLabels', {'KELURAHAN': 'no label', 'KECAMATAN': 'no label', });
lyr_BatasKecamatanKotaMalang_7.set('fieldLabels', {'Id': 'hidden field', 'Kecamatan': 'no label', 'Luas': 'no label', });
lyr_BatasKecamatanKotaMalang_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});