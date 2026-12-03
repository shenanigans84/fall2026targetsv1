var wms_layers = [];


        var lyr_Esriworldstreetmap_0 = new ol.layer.Tile({
            'title': 'Esri world streetmap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Newlyelectedverbalsupport_1 = new ol.format.GeoJSON();
var features_Newlyelectedverbalsupport_1 = format_Newlyelectedverbalsupport_1.readFeatures(json_Newlyelectedverbalsupport_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Newlyelectedverbalsupport_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Newlyelectedverbalsupport_1.addFeatures(features_Newlyelectedverbalsupport_1);
var lyr_Newlyelectedverbalsupport_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Newlyelectedverbalsupport_1, 
                style: style_Newlyelectedverbalsupport_1,
                popuplayertitle: 'Newly elected (verbal support)',
                interactive: true,
                title: '<img src="styles/legend/Newlyelectedverbalsupport_1.png" /> Newly elected (verbal support)'
            });
var format_Newlyelectedverbalopposition_2 = new ol.format.GeoJSON();
var features_Newlyelectedverbalopposition_2 = format_Newlyelectedverbalopposition_2.readFeatures(json_Newlyelectedverbalopposition_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Newlyelectedverbalopposition_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Newlyelectedverbalopposition_2.addFeatures(features_Newlyelectedverbalopposition_2);
var lyr_Newlyelectedverbalopposition_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Newlyelectedverbalopposition_2, 
                style: style_Newlyelectedverbalopposition_2,
                popuplayertitle: 'Newly elected (verbal opposition)',
                interactive: true,
                title: '<img src="styles/legend/Newlyelectedverbalopposition_2.png" /> Newly elected (verbal opposition)'
            });
var format_NewlyElected2027UNDECIDED_3 = new ol.format.GeoJSON();
var features_NewlyElected2027UNDECIDED_3 = format_NewlyElected2027UNDECIDED_3.readFeatures(json_NewlyElected2027UNDECIDED_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NewlyElected2027UNDECIDED_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NewlyElected2027UNDECIDED_3.addFeatures(features_NewlyElected2027UNDECIDED_3);
var lyr_NewlyElected2027UNDECIDED_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NewlyElected2027UNDECIDED_3, 
                style: style_NewlyElected2027UNDECIDED_3,
                popuplayertitle: 'Newly Elected 2027 (UNDECIDED)',
                interactive: true,
                title: '<img src="styles/legend/NewlyElected2027UNDECIDED_3.png" /> Newly Elected 2027 (UNDECIDED)'
            });
var format_Tier12026_4 = new ol.format.GeoJSON();
var features_Tier12026_4 = format_Tier12026_4.readFeatures(json_Tier12026_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tier12026_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tier12026_4.addFeatures(features_Tier12026_4);
var lyr_Tier12026_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tier12026_4, 
                style: style_Tier12026_4,
                popuplayertitle: 'Tier 1 2026',
                interactive: true,
                title: '<img src="styles/legend/Tier12026_4.png" /> Tier 1 2026'
            });
var format_Tier22026_5 = new ol.format.GeoJSON();
var features_Tier22026_5 = format_Tier22026_5.readFeatures(json_Tier22026_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tier22026_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tier22026_5.addFeatures(features_Tier22026_5);
var lyr_Tier22026_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tier22026_5, 
                style: style_Tier22026_5,
                popuplayertitle: 'Tier 2 2026',
                interactive: true,
                title: '<img src="styles/legend/Tier22026_5.png" /> Tier 2 2026'
            });

lyr_Esriworldstreetmap_0.setVisible(true);lyr_Newlyelectedverbalsupport_1.setVisible(true);lyr_Newlyelectedverbalopposition_2.setVisible(true);lyr_NewlyElected2027UNDECIDED_3.setVisible(true);lyr_Tier12026_4.setVisible(true);lyr_Tier22026_5.setVisible(true);
var layersList = [lyr_Esriworldstreetmap_0,lyr_Newlyelectedverbalsupport_1,lyr_Newlyelectedverbalopposition_2,lyr_NewlyElected2027UNDECIDED_3,lyr_Tier12026_4,lyr_Tier22026_5];
lyr_Newlyelectedverbalsupport_1.set('fieldAliases', {'district_id': 'district_id', 'state': 'state', 'district': 'district', 'candidate': 'candidate', 'category': 'category', });
lyr_Newlyelectedverbalopposition_2.set('fieldAliases', {'district_id': 'district_id', 'state': 'state', 'district': 'district', 'candidate': 'candidate', 'category': 'category', });
lyr_NewlyElected2027UNDECIDED_3.set('fieldAliases', {'district_id': 'district_id', 'state': 'state', 'district': 'district', 'candidate': 'candidate', 'category': 'category', });
lyr_Tier12026_4.set('fieldAliases', {'district_id': 'district_id', 'state': 'state', 'district': 'district', 'candidate': 'candidate', 'category': 'category', });
lyr_Tier22026_5.set('fieldAliases', {'district_id': 'district_id', 'state': 'state', 'district': 'district', 'candidate': 'candidate', 'category': 'category', });
lyr_Newlyelectedverbalsupport_1.set('fieldImages', {'district_id': 'TextEdit', 'state': 'TextEdit', 'district': 'TextEdit', 'candidate': 'TextEdit', 'category': 'TextEdit', });
lyr_Newlyelectedverbalopposition_2.set('fieldImages', {'district_id': 'TextEdit', 'state': 'TextEdit', 'district': 'TextEdit', 'candidate': 'TextEdit', 'category': 'TextEdit', });
lyr_NewlyElected2027UNDECIDED_3.set('fieldImages', {'district_id': 'TextEdit', 'state': 'TextEdit', 'district': 'TextEdit', 'candidate': 'TextEdit', 'category': 'TextEdit', });
lyr_Tier12026_4.set('fieldImages', {'district_id': 'TextEdit', 'state': 'TextEdit', 'district': 'TextEdit', 'candidate': 'TextEdit', 'category': 'TextEdit', });
lyr_Tier22026_5.set('fieldImages', {'district_id': 'TextEdit', 'state': 'TextEdit', 'district': 'TextEdit', 'candidate': 'TextEdit', 'category': 'TextEdit', });
lyr_Newlyelectedverbalsupport_1.set('fieldLabels', {'district_id': 'no label', 'state': 'inline label - visible with data', 'district': 'inline label - visible with data', 'candidate': 'inline label - visible with data', 'category': 'inline label - visible with data', });
lyr_Newlyelectedverbalopposition_2.set('fieldLabels', {'district_id': 'no label', 'state': 'inline label - visible with data', 'district': 'inline label - visible with data', 'candidate': 'inline label - visible with data', 'category': 'inline label - visible with data', });
lyr_NewlyElected2027UNDECIDED_3.set('fieldLabels', {'district_id': 'no label', 'state': 'inline label - visible with data', 'district': 'inline label - visible with data', 'candidate': 'inline label - visible with data', 'category': 'inline label - visible with data', });
lyr_Tier12026_4.set('fieldLabels', {'district_id': 'no label', 'state': 'inline label - visible with data', 'district': 'inline label - visible with data', 'candidate': 'inline label - visible with data', 'category': 'inline label - visible with data', });
lyr_Tier22026_5.set('fieldLabels', {'district_id': 'no label', 'state': 'inline label - visible with data', 'district': 'inline label - visible with data', 'candidate': 'inline label - visible with data', 'category': 'inline label - visible with data', });
lyr_Tier22026_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
var format_zipcodesforcongressionalmaps_0 = new ol.format.GeoJSON();

var features_zipcodesforcongressionalmaps_0 =
    format_zipcodesforcongressionalmaps_0.readFeatures(
        json_zipcodesforcongressionalmaps_0,
        {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'}
    );

var jsonSource_zipcodesforcongressionalmaps_0 = new ol.source.Vector({
    features: features_zipcodesforcongressionalmaps_0
});

var lyr_zipcodesforcongressionalmaps_0 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_zipcodesforcongressionalmaps_0,
    style: style_zipcodesforcongressionalmaps_0,
    popuplayertitle: 'Passed Resolutions',
    interactive: true,
    title: 'Passed Resolutions'
});

lyr_zipcodesforcongressionalmaps_0.setVisible(true);

lyr_zipcodesforcongressionalmaps_0.set('fieldAliases', {
    'Name': 'Municipality',
    'State': 'State',
    'Zip': 'ZIP Code',
    'Resolution_Passed': 'Resolution Passed',
    'Resolution_text': 'Resolution Text'
});

lyr_zipcodesforcongressionalmaps_0.set('fieldImages', {
    'Name': 'TextEdit',
    'State': 'TextEdit',
    'Zip': 'TextEdit',
    'Resolution_Passed': 'TextEdit',
    'Resolution_text': 'TextEdit'
});

lyr_zipcodesforcongressionalmaps_0.set('fieldLabels', {
    'Name': 'inline label - visible with data',
    'State': 'inline label - visible with data',
    'Zip': 'inline label - visible with data',
    'Resolution_Passed': 'inline label - visible with data',
    'Resolution_text': 'inline label - visible with data'
});

layersList.push(lyr_zipcodesforcongressionalmaps_0);
