// i18n.js — interface translations (English, Spanish, Portuguese).
//
// How it works
//   • English text for the page lives in index.html as usual. Elements marked
//     with data-i18n="key" (or -html, -title, -aria, -alt) are translated by
//     looking up that key below; their English text is read from the page.
//   • Text built in code (status messages, PDF report) uses t('key', {vars}).
//     Its English version is in I18N.en.
//   • A key missing from a language falls back to English, so adding a new
//     English phrase never breaks the Spanish or Portuguese pages.
//
// To add or change text: edit the English in index.html (or I18N.en), then
// add the same key to I18N.es and I18N.pt.
'use strict';

const I18N_LANGS = { en: 'EN', es: 'ES', pt: 'PT' };

const I18N = {
  // English for text built in code. Page text is read from index.html.
  en: {
    themeToLight:   'Switch to light theme',
    themeToDark:    'Switch to dark theme',
    filename:       'Filename: {v}',
    timestamp:      'Timestamp: {v}',
    latitude:       'Latitude: {v}',
    longitude:      'Longitude: {v}',
    device:         'Device: {v}',
    imageSize:      'Image size: {v}',
    na:             'N/A',
    noImages:       'No images loaded',
    imagesLoaded1:  '{n} image loaded',
    imagesLoadedN:  '{n} images loaded',
    demoLoaded:     '{n} demo images loaded',
    couldNotOpen:   'Couldn’t open "{name}": {msg}',
    decodeFailed:   'Image decode failed.',
    selectOutput:   'Select at least one output type.',
    progress:       'Progress: {pct} %',
    building:       'Building outputs…',
    done:           'Done — click a button to download.',
    batchFailed:    'Batch failed: {msg}',
    dlCsv:          'Download CSV',
    dlCsvOff:       'Enable "Table (CSV)" before processing to generate this',
    dlPdf:          'Download PDF report',
    dlPdfOff:       'Enable "PDF report" before processing to generate this',
    dlZip:          'Download ZIP',
    dlZipOff:       'Enable "Blended JPEGs" or "Boolean masks" before processing to generate this',
    ratio:          'Ratio: {v}',
    opacity:        'Blended opacity: {v}',
    commentLines:   '{n} of {max} lines',
    clickZoom:      'Click to zoom',
    pdfOriginal:    'Original image',
    pdfClassified:  'Classified image',
    pdfCover:       'Canopy cover: {v} %',
    pdfTitle:       'Canopeo Report',
    pdfHeader:      'Report {project}created on {date} — Page {p} of {n}',
    pdfFor:         'for {project} ',
    pdfComments:    'Comments: {text}',
    pdfFooter:      'Analyzed with Canopeo Drag&Drop v{version} — ratio {ratio}, noise reduction {nr}, {size} size',
    on:             'on',
    off:            'off',
    sizeOriginal:   'original',
  },

  es: {
    // code
    themeToLight:   'Cambiar a tema claro',
    themeToDark:    'Cambiar a tema oscuro',
    filename:       'Archivo: {v}',
    timestamp:      'Fecha y hora: {v}',
    latitude:       'Latitud: {v}',
    longitude:      'Longitud: {v}',
    device:         'Dispositivo: {v}',
    imageSize:      'Tamaño de imagen: {v}',
    na:             'N/D',
    noImages:       'No hay imágenes cargadas',
    imagesLoaded1:  '{n} imagen cargada',
    imagesLoadedN:  '{n} imágenes cargadas',
    demoLoaded:     '{n} imágenes de demostración cargadas',
    couldNotOpen:   'No se pudo abrir "{name}": {msg}',
    decodeFailed:   'No se pudo decodificar la imagen.',
    selectOutput:   'Seleccione al menos un tipo de salida.',
    progress:       'Progreso: {pct} %',
    building:       'Generando archivos…',
    done:           'Listo — haga clic en un botón para descargar.',
    batchFailed:    'Error en el procesamiento: {msg}',
    dlCsv:          'Descargar CSV',
    dlCsvOff:       'Active "Tabla (CSV)" antes de procesar para generar este archivo',
    dlPdf:          'Descargar informe PDF',
    dlPdfOff:       'Active "Informe PDF" antes de procesar para generar este archivo',
    dlZip:          'Descargar ZIP',
    dlZipOff:       'Active "JPEG superpuestos" o "Máscaras binarias" antes de procesar para generar este archivo',
    ratio:          'Umbral: {v}',
    opacity:        'Opacidad: {v}',
    commentLines:   '{n} de {max} líneas',
    clickZoom:      'Haga clic para ampliar',
    pdfOriginal:    'Imagen original',
    pdfClassified:  'Imagen clasificada',
    pdfCover:       'Cobertura verde: {v} %',
    pdfTitle:       'Informe de Canopeo',
    pdfHeader:      'Informe {project}creado el {date} — Página {p} de {n}',
    pdfFor:         'de {project} ',
    pdfComments:    'Comentarios: {text}',
    pdfFooter:      'Analizado con Canopeo Drag&Drop v{version} — umbral {ratio}, reducción de ruido {nr}, tamaño {size}',
    on:             'activada',
    off:            'desactivada',
    sizeOriginal:   'original',

    // page
    helpMenu:       'Ayuda',
    menuAbout:      'Acerca de',
    menuGuide:      'Guía del usuario',
    menuLicense:    'Licencia',
    installApp:     'Instalar app',
    langLabel:      'Idioma',
    emptyState:     'Suelte aquí sus fotos cenitales del cultivo<br />— o use <strong>Cargar imágenes</strong> a la derecha para comenzar.',
    dragOverlay:    'Suelte las imágenes para cargarlas',
    loadTitle:      'Cargar imágenes',
    loadBtn:        'Cargar imágenes',
    loadHint:       'PNG o JPG · o arrastre los archivos al área de la foto',
    procSize:       'Tamaño de procesamiento',
    procSizeSub:    'Reducir el tamaño acelera el análisis con una pérdida mínima de precisión.',
    adjustTitle:    'Ajustar e inspeccionar',
    coverCaption:   'cobertura verde',
    prevImage:      'Imagen anterior',
    nextImage:      'Imagen siguiente',
    stricter:       'más estricto',
    morePermissive: 'más permisivo',
    ratioHint:      'Valores de umbral entre 0,95 y 0,98 funcionan bien para la mayoría de los cultivos y condiciones de campo.',
    noiseReduction: 'Eliminar puntos aislados (reducción de ruido)',
    overlayColor:   'Color de superposición',
    colorNeon:      'Verde neón',
    colorWhite:     'Blanco',
    colorYellow:    'Amarillo',
    colorCyan:      'Cian',
    colorPurple:    'Violeta',
    colorOrange:    'Naranja',
    colorPink:      'Rosa',
    colorOriginal:  'Colores originales de los píxeles',
    photo:          'foto',
    overlay:        'superposición',
    runTitle:       'Procesar y descargar',
    outputsToSave:  'Archivos a guardar',
    outTable:       'Tabla (CSV)',
    outPdf:         'Informe PDF',
    pdfOptions:     'Opciones del informe PDF',
    outBlended:     'JPEG superpuestos',
    stampOptions:   'Rótulo en la imagen superpuesta',
    outMask:        'Máscaras binarias (PNG)',
    processBatch:   'Procesar imágenes',
    resultsTitle:   'Resultados',
    clear:          'Borrar',
    thOriginal:     'Original',
    thMask:         'Máscara',
    thCover:        'Cobertura %',
    thFilename:     'Archivo',
    thTimestamp:    'Fecha y hora',
    thLat:          'Lat',
    thLon:          'Lon',
    zoomedImage:    'Imagen ampliada',
    stampTitle:     'Rótulo en la imagen superpuesta',
    doneBtn:        'Listo',
    noStamp:        'Sin rótulo',
    stampCover:     'Cobertura verde',
    stampDetails:   'Cobertura verde y datos de la imagen',
    pdfModalTitle:  'Informe PDF',
    projectName:    'Nombre del proyecto (opcional)',
    comments:       'Comentarios (opcional)',
    aboutTitle:     'Acerca de',
    versionLine:    'Versión de Canopeo Drag&Drop:',
    aboutDesc:      'Canopeo es una herramienta para cuantificar la fracción de cobertura verde del dosel a partir de imágenes cenitales. Canopeo ayuda a los usuarios a monitorear el crecimiento de la vegetación, evaluar prácticas de manejo y apoyar la investigación agronómica y ecológica.',
    hReference:     'Referencia',
    hDevelopers:    'Desarrolladores',
    hContact:       'Contacto',
    contactText:    'Para preguntas, reportes de errores, solicitudes de nuevas funciones o posibles colaboraciones, escríbanos a:',
    hPrivacy:       'Privacidad',
    privacyText:    'Esta es una aplicación web que funciona en el navegador: sus imágenes se procesan por completo en su propio dispositivo. Las imágenes no se envían a ningún servidor.',
    guideTitle:     'Guía del usuario',
    gHBest:         'Buenas prácticas para tomar las imágenes',
    gBest:          'Para obtener los mejores resultados, tome las imágenes aproximadamente a la altura del hombro, con la cámara apuntando directamente hacia abajo al dosel. Mantenga fuera del encuadre objetos ajenos (zapatos, banderines, estacas de marcación, sensores de suelo) y evite hojas brillantes o con reflejos, que pueden clasificarse mal. Las sombras suaves o dispersas no suelen ser un problema; las sombras marcadas de su propio cuerpo se pueden reducir ubicándose de modo que no quede entre el sol y el área fotografiada. Los días soleados y despejados y los días nublados con abundante luz difusa suelen producir las mejores imágenes. Evite las primeras horas de la mañana y el atardecer, que pueden introducir reflejos especulares.',
    gLoad:          '<strong>Cargar imágenes</strong><br />Presione para seleccionar una o más imágenes en formato PNG, JPG o JPEG. Se pueden seleccionar varios archivos a la vez. También puede arrastrar y soltar archivos de imagen directamente en el panel de imagen de la izquierda. La etiqueta debajo indica el número de imágenes cargadas.',
    gSize:          '<strong>Tamaño de procesamiento</strong><br />Resolución con la que se calcula la cobertura del dosel. "Original" procesa las imágenes cerca de su tamaño nativo para obtener la mayor precisión. "~1 MPx" reduce las imágenes grandes para que su lado mayor mida 1280 píxeles (entre 1 y 1,6 megapíxeles, conservando la proporción) y se recomienda para procesar muchas fotos de alta resolución; los valores de cobertura del dosel resultantes suelen diferir en menos de 0,4 % del resultado a resolución completa.',
    gNav:           '<strong>Inspeccionar imágenes (Anterior / Siguiente)</strong><br />Recorra la lista de imágenes cargadas. El contador del panel de información muestra su posición en la lista, y los botones Anterior / Siguiente vuelven al inicio al llegar a los extremos.',
    gInfo:          '<strong>Información de la imagen</strong><br />Muestra los metadatos de la imagen actual: número de imagen dentro de la lista cargada, nombre del archivo, porcentaje de cobertura del dosel calculado, fecha y hora de captura, coordenadas GPS, dispositivo de captura y dimensiones de procesamiento seguidas de los megapíxeles entre paréntesis. Los megapíxeles se muestran con un color que indica la velocidad de respuesta: verde para menos de 5 MPx (rápido), ámbar para 5–20 MPx (perceptible pero aceptable) y bordó para más de 20 MPx (los controles deslizantes pueden responder con retraso y cada imagen puede tardar un momento). La fecha y hora y los datos GPS se leen de los metadatos EXIF del archivo y pueden mostrar "N/D" en imágenes procesadas o en formato PNG que hayan perdido sus datos EXIF originales.',
    gRatio:         '<strong>Umbral (ratio R/G y B/G)</strong><br />Nivel de exigencia de los umbrales de ratio R/G y B/G usados para clasificar un píxel como verde. Los valores más bajos (alrededor de 0,90) son más estrictos y pueden omitir tejido amarillo verdoso o muy sombreado; los valores más altos (hacia 1,10) son más permisivos y pueden incluir hojas senescentes o amarillentas. El rango recomendado es 0,95–0,98 y funciona bien para la mayoría de los cultivos y condiciones de iluminación.',
    gNoise:         '<strong>Reducción de ruido</strong><br />Cuando está activada, elimina puntos aislados (normalmente malezas pequeñas, píxeles de rastrojo con un leve tinte verde o artefactos de compresión JPEG). El tamaño mínimo de los grupos se ajusta automáticamente a la resolución de la imagen, por lo que la misma opción funciona tanto con fotos pequeñas de teléfono como con imágenes grandes de dron.',
    gColor:         '<strong>Color de superposición de la máscara</strong><br />Define el color de los píxeles del dosel en la máscara de clasificación. Los colores neón ofrecen un contraste brillante para máxima visibilidad sobre fondos típicos. "Blanco" coincide con el estilo visual del artículo original de Canopeo de 2015. "Original" conserva los colores de los píxeles de la imagen, lo que sirve para verificar si la clasificación siguió correctamente los bordes de las hojas. Los píxeles que no corresponden al dosel siempre se muestran en negro. El color seleccionado también se usa en los JPEG superpuestos que se guardan al procesar las imágenes.',
    gOpacity:       '<strong>Opacidad de la superposición</strong><br />Controla cómo se combina la máscara de clasificación con la imagen mostrada. Un valor de 0 muestra solo la foto original; 100 muestra solo la máscara. Los valores intermedios son útiles para verificar visualmente la máscara de clasificación.',
    gOutputs:       '<strong>Archivos a guardar (Tabla / Informe PDF / JPEG superpuestos / Máscaras binarias)</strong><br />Selecciona qué archivos se generarán al procesar las imágenes. "Tabla" genera un CSV con una fila por imagen que contiene el nombre del archivo, la cobertura del dosel, las coordenadas GPS, la fecha y hora, el dispositivo y las dimensiones de procesamiento. "Informe PDF" genera un documento con tres imágenes por página, que muestra cada foto original junto a su imagen clasificada y sus metadatos. "JPEG superpuestos" genera un JPEG por imagen con la foto original superpuesta con la máscara de clasificación según la opacidad actual, igual a lo que se ve en pantalla. "Máscaras binarias" genera un PNG por imagen en el que los píxeles del dosel son blancos y el fondo es negro; estas máscaras sirven para análisis posteriores o para combinarlas con otras herramientas. Las máscaras binarias y los JPEG superpuestos se empaquetan juntos en un único archivo ZIP. Debe seleccionar al menos una opción.',
    gOptions:       '<strong>Opciones de salida (ícono de lápiz)</strong><br />Aparece junto a "Informe PDF" y "JPEG superpuestos" cuando están marcados. Para el informe PDF puede agregar un nombre de proyecto y un comentario de hasta tres líneas. En las imágenes superpuestas puede rotular la cobertura del dosel en la esquina inferior derecha, sola o junto con el nombre del archivo, la fecha y hora y las coordenadas. El rótulo está desactivado por defecto y nunca se agrega a las máscaras binarias. Tenga en cuenta que las coordenadas rotuladas revelan dónde se tomó la foto a cualquier persona con quien comparta la imagen.',
    gProcess:       '<strong>Procesar imágenes</strong><br />Ejecuta la clasificación en todas las imágenes cargadas con la configuración actual y descarga los archivos seleccionados a través del navegador; no hace falta elegir una carpeta antes, ya que las páginas web no pueden escribir directamente en su sistema de archivos como lo hace una aplicación de escritorio. La barra de progreso indica el avance y la etiqueta debajo muestra el estado. El tiempo de procesamiento depende del tamaño seleccionado y del número de imágenes; las imágenes muy grandes en resolución "Original" pueden tardar un segundo o más cada una.',
    gHDisplay:      'Visualización y archivos guardados',
    gDisplay:       'La imagen que se muestra en la ventana principal es una vista previa reducida, limitada a unos 800 píxeles en su lado mayor para que la interfaz responda bien incluso con fotos muy grandes. La clasificación se realiza con la resolución elegida en "Tamaño de procesamiento", que puede ser mucho mayor, y los JPEG y PNG que se escriben en el ZIP al procesar las imágenes usan esa resolución de procesamiento completa. Por eso, las imágenes clasificadas y superpuestas guardadas pueden verse algo más nítidas que la vista previa en pantalla, y los píxeles de los bordes de las hojas pueden diferir ligeramente entre ambas debido a la reducción. El porcentaje de cobertura del dosel que se muestra en la barra lateral y en el CSV siempre se calcula con la resolución de procesamiento, nunca con la de visualización.',
    gHWeb:          'Acerca de esta versión web',
    gWeb:           'Esta es una versión de Canopeo para el navegador. Todo, incluida la decodificación de imágenes, la clasificación y el empaquetado de archivos, se ejecuta localmente en su dispositivo. Las imágenes nunca se envían a ningún servidor. Como es una aplicación web progresiva (PWA), también puede instalarla (vea "Instalar app" en la barra de menú, donde esté disponible) para usarla sin conexión, como una aplicación.',
    licenseTitle:   'Licencia',
  },

  pt: {
    // code
    themeToLight:   'Mudar para o tema claro',
    themeToDark:    'Mudar para o tema escuro',
    filename:       'Arquivo: {v}',
    timestamp:      'Data e hora: {v}',
    latitude:       'Latitude: {v}',
    longitude:      'Longitude: {v}',
    device:         'Dispositivo: {v}',
    imageSize:      'Tamanho da imagem: {v}',
    na:             'N/D',
    noImages:       'Nenhuma imagem carregada',
    imagesLoaded1:  '{n} imagem carregada',
    imagesLoadedN:  '{n} imagens carregadas',
    demoLoaded:     '{n} imagens de demonstração carregadas',
    couldNotOpen:   'Não foi possível abrir "{name}": {msg}',
    decodeFailed:   'Não foi possível decodificar a imagem.',
    selectOutput:   'Selecione pelo menos um tipo de saída.',
    progress:       'Progresso: {pct} %',
    building:       'Gerando arquivos…',
    done:           'Pronto — clique em um botão para baixar.',
    batchFailed:    'Falha no processamento: {msg}',
    dlCsv:          'Baixar CSV',
    dlCsvOff:       'Ative "Tabela (CSV)" antes de processar para gerar este arquivo',
    dlPdf:          'Baixar relatório PDF',
    dlPdfOff:       'Ative "Relatório PDF" antes de processar para gerar este arquivo',
    dlZip:          'Baixar ZIP',
    dlZipOff:       'Ative "JPEGs sobrepostos" ou "Máscaras binárias" antes de processar para gerar este arquivo',
    ratio:          'Limiar: {v}',
    opacity:        'Opacidade da sobreposição: {v}',
    commentLines:   '{n} de {max} linhas',
    clickZoom:      'Clique para ampliar',
    pdfOriginal:    'Imagem original',
    pdfClassified:  'Imagem classificada',
    pdfCover:       'Cobertura do dossel: {v} %',
    pdfTitle:       'Relatório do Canopeo',
    pdfHeader:      'Relatório {project}criado em {date} — Página {p} de {n}',
    pdfFor:         'do projeto {project} ',
    pdfComments:    'Comentários: {text}',
    pdfFooter:      'Analisado com Canopeo Drag&Drop v{version} — limiar {ratio}, redução de ruído {nr}, tamanho {size}',
    on:             'ativada',
    off:            'desativada',
    sizeOriginal:   'original',

    // page
    helpMenu:       'Ajuda',
    menuAbout:      'Sobre',
    menuGuide:      'Guia do usuário',
    menuLicense:    'Licença',
    installApp:     'Instalar app',
    langLabel:      'Idioma',
    emptyState:     'Arraste e solte aqui suas fotos do dossel, tiradas de cima para baixo<br />— ou use <strong>Carregar imagens</strong> à direita para começar.',
    dragOverlay:    'Solte as imagens para carregá-las',
    loadTitle:      'Carregar imagens',
    loadBtn:        'Carregar imagens',
    loadHint:       'PNG ou JPG · ou arraste os arquivos para a área da foto',
    procSize:       'Tamanho de processamento',
    procSizeSub:    'Reduzir o tamanho acelera a análise com perda mínima de precisão.',
    adjustTitle:    'Ajustar e inspecionar',
    coverCaption:   'cobertura do dossel',
    prevImage:      'Imagem anterior',
    nextImage:      'Próxima imagem',
    stricter:       'mais rigoroso',
    morePermissive: 'mais permissivo',
    ratioHint:      'Valores de limiar entre 0,95 e 0,98 funcionam bem para a maioria das culturas e condições de campo.',
    noiseReduction: 'Remover pequenos pontos isolados (redução de ruído)',
    overlayColor:   'Cor da sobreposição',
    colorNeon:      'Verde neon',
    colorWhite:     'Branco',
    colorYellow:    'Amarelo',
    colorCyan:      'Ciano',
    colorPurple:    'Roxo',
    colorOrange:    'Laranja',
    colorPink:      'Rosa',
    colorOriginal:  'Cores originais dos pixels',
    photo:          'foto',
    overlay:        'sobreposição',
    runTitle:       'Processar e baixar',
    outputsToSave:  'Arquivos a salvar',
    outTable:       'Tabela (CSV)',
    outPdf:         'Relatório PDF',
    pdfOptions:     'Opções do relatório PDF',
    outBlended:     'JPEGs sobrepostos',
    stampOptions:   'Texto na imagem sobreposta',
    outMask:        'Máscaras binárias (PNG)',
    processBatch:   'Processar imagens',
    resultsTitle:   'Resultados',
    clear:          'Limpar',
    thOriginal:     'Original',
    thMask:         'Máscara',
    thCover:        'Cobertura (%)',
    thFilename:     'Arquivo',
    thTimestamp:    'Data e hora',
    thLat:          'Lat',
    thLon:          'Lon',
    zoomedImage:    'Imagem ampliada',
    stampTitle:     'Texto na imagem sobreposta',
    doneBtn:        'Pronto',
    noStamp:        'Sem texto',
    stampCover:     'Cobertura do dossel',
    stampDetails:   'Cobertura do dossel e dados da imagem',
    pdfModalTitle:  'Relatório PDF',
    projectName:    'Nome do projeto (opcional)',
    comments:       'Comentários (opcional)',
    aboutTitle:     'Sobre',
    versionLine:    'Versão do Canopeo Drag&Drop:',
    aboutDesc:      'O Canopeo é uma ferramenta para quantificar a fração de cobertura verde do dossel a partir de imagens tiradas de cima para baixo. O Canopeo ajuda os usuários a acompanhar o crescimento da vegetação, avaliar práticas de manejo e apoiar pesquisas agronômicas e ecológicas.',
    hReference:     'Referência',
    hDevelopers:    'Desenvolvedores',
    hContact:       'Contato',
    contactText:    'Para dúvidas, relatos de erros, pedidos de novos recursos ou possíveis colaborações, escreva para:',
    hPrivacy:       'Privacidade',
    privacyText:    'Este é um aplicativo web que funciona no navegador: suas imagens são processadas inteiramente no seu próprio dispositivo. Nenhum dado sai do seu dispositivo.',
    guideTitle:     'Guia do usuário',
    gHBest:         'Boas práticas para obter as imagens',
    gBest:          'Para obter os melhores resultados, tire as imagens aproximadamente na altura do ombro, com a câmera apontada diretamente para baixo, para o dossel. Mantenha fora do enquadramento objetos estranhos (calçados ou botas, bandeirinhas, estacas de marcação, sensores de solo) e evite folhas brilhantes (com reflexo), que podem ser classificadas incorretamente. Sombras leves ou dispersas geralmente não são um problema; sombras fortes do seu próprio corpo podem ser minimizadas posicionando-se de modo a não ficar entre o sol e a área fotografada. Dias ensolarados de céu limpo e dias nublados com bastante luz difusa costumam produzir as melhores imagens. Evite o início da manhã e o fim da tarde, que podem introduzir reflexão especular.',
    gLoad:          '<strong>Carregar imagens</strong><br />Clique para selecionar uma ou mais imagens nos formatos PNG, JPG ou JPEG. Vários arquivos podem ser selecionados de uma vez. Você também pode arrastar e soltar arquivos de imagem diretamente no painel de imagem à esquerda. O texto logo abaixo mostra o número de imagens carregadas.',
    gSize:          '<strong>Tamanho de processamento</strong><br />Resolução em que a cobertura do dossel é calculada. "Original" processa as imagens perto do seu tamanho nativo, para maior precisão. "~1 MPx" reduz imagens grandes para que o lado maior tenha 1280 pixels (cerca de 1 a 1,6 megapixel, mantendo a proporção) e é recomendado para processar muitas fotos de alta resolução; os valores de cobertura do dossel resultantes geralmente ficam a menos de 0,4 % do resultado em resolução completa.',
    gNav:           '<strong>Inspecionar imagens (Anterior / Próxima)</strong><br />Percorra a lista de imagens carregadas. O contador "Imagem" no painel de informações mostra sua posição na lista, e a navegação é circular: após a última imagem volta à primeira, e vice-versa.',
    gInfo:          '<strong>Informações da imagem</strong><br />Mostra os metadados da imagem atual: número da imagem na lista carregada, nome do arquivo, porcentagem de cobertura do dossel calculada, data e hora da captura, coordenadas GPS, dispositivo de captura e dimensões de processamento seguidas dos megapixels entre parênteses. Os megapixels são coloridos como indicação de desempenho: verde para menos de 5 MPx (rápido), âmbar para 5–20 MPx (perceptível, mas aceitável) e bordô para mais de 20 MPx (os controles deslizantes podem demorar a responder e cada imagem pode levar um momento). Data e hora e GPS são lidos dos metadados EXIF do arquivo e podem mostrar "N/D" em imagens processadas ou em formato PNG que perderam os dados EXIF originais.',
    gRatio:         '<strong>Limiar (razão R/G e B/G)</strong><br />Define o rigor dos limites das razões R/G e B/G usados para classificar um pixel como verde. Valores mais baixos (por volta de 0,90) são mais rigorosos e podem deixar de fora tecido verde-amarelado ou muito sombreado; valores mais altos (próximos de 1,10) são mais permissivos e podem incluir folhas senescentes ou amareladas. A faixa recomendada é 0,95–0,98 e funciona bem para a maioria das culturas e condições de iluminação.',
    gNoise:         '<strong>Redução de ruído</strong><br />Quando ativada, remove pequenos pontos isolados (geralmente plantas daninhas pequenas, pixels de palhada com leve tom verde ou artefatos de compressão JPEG). O tamanho mínimo dos agrupamentos se ajusta automaticamente à resolução da imagem, então a mesma opção funciona tanto para fotos pequenas de celular quanto para imagens grandes de drone.',
    gColor:         '<strong>Cor da sobreposição da máscara</strong><br />Define a cor dos pixels do dossel na máscara de classificação. As cores neon oferecem contraste intenso para máxima visibilidade sobre fundos típicos. "Branco" corresponde ao estilo visual do artigo original do Canopeo de 2015. "Original" preserva as cores dos pixels da imagem, o que ajuda a verificar se a classificação seguiu corretamente as bordas das folhas. Os pixels que não são dossel são sempre pretos. A cor selecionada também é usada nos JPEGs sobrepostos salvos durante o processamento.',
    gOpacity:       '<strong>Opacidade da sobreposição</strong><br />Controla como a máscara de classificação é combinada com a imagem exibida. O valor 0 mostra apenas a foto original; 100 mostra apenas a máscara. Valores intermediários são úteis para verificar visualmente a máscara de classificação.',
    gOutputs:       '<strong>Arquivos a salvar (Tabela / Relatório PDF / JPEGs sobrepostos / Máscaras binárias)</strong><br />Seleciona quais arquivos o processamento vai gerar. "Tabela" grava um CSV com uma linha por imagem contendo o nome do arquivo, a cobertura do dossel, as coordenadas GPS, a data e hora, o dispositivo e as dimensões de processamento. "Relatório PDF" gera um documento com três imagens por página, mostrando cada foto original ao lado da imagem classificada e dos metadados. "JPEGs sobrepostos" grava um JPEG por imagem com a foto original sobreposta pela máscara de classificação na opacidade atual, igual ao que aparece na tela. "Máscaras binárias" grava um PNG por imagem em que os pixels do dossel são brancos e o fundo é preto; essas máscaras servem para análises posteriores ou para uso com outras ferramentas. As máscaras binárias e os JPEGs sobrepostos são empacotados juntos em um único arquivo ZIP. Pelo menos uma opção deve ser selecionada.',
    gOptions:       '<strong>Opções de saída (ícone de lápis)</strong><br />Aparece ao lado de "Relatório PDF" e "JPEGs sobrepostos" quando estão marcados. No relatório PDF, você pode adicionar um nome de projeto e um comentário de até três linhas. Nas imagens sobrepostas, você pode inserir a cobertura do dossel no canto inferior direito, sozinha ou com o nome do arquivo, a data e hora e as coordenadas. O texto vem desativado e nunca é adicionado às máscaras binárias. Lembre-se de que as coordenadas inseridas na imagem revelam onde a foto foi tirada para qualquer pessoa com quem você compartilhar a imagem.',
    gProcess:       '<strong>Processar imagens</strong><br />Executa a classificação em todas as imagens carregadas com as configurações atuais e baixa os arquivos selecionados pelo navegador; não é preciso escolher uma pasta antes, pois páginas web não podem gravar diretamente no seu sistema de arquivos como um aplicativo de computador. A barra de progresso acompanha o andamento e o texto abaixo dela mostra o status. O tempo de processamento depende do tamanho selecionado e do número de imagens; imagens muito grandes na resolução "Original" podem levar um segundo ou mais cada.',
    gHDisplay:      'Exibição e arquivos salvos',
    gDisplay:       'A imagem mostrada na janela principal é uma prévia reduzida, limitada a cerca de 800 pixels no lado maior para que a interface continue ágil mesmo com fotos muito grandes. A classificação em si é feita na resolução escolhida em "Tamanho de processamento", que pode ser bem maior, e os JPEGs e PNGs gravados no ZIP durante o processamento usam essa resolução de processamento completa. Por isso, as imagens classificadas e sobrepostas salvas podem parecer um pouco mais nítidas que a prévia na tela, e os pixels das bordas das folhas podem diferir levemente entre as duas por causa da redução. A porcentagem de cobertura do dossel mostrada na barra lateral e no CSV é sempre calculada na resolução de processamento, nunca na de exibição.',
    gHWeb:          'Sobre esta versão web',
    gWeb:           'Esta é uma versão do Canopeo para o navegador. Tudo, incluindo a decodificação das imagens, a classificação e o empacotamento dos arquivos, é executado localmente no seu dispositivo. Nenhum dado sai do seu dispositivo. Por ser um aplicativo web progressivo (PWA), você também pode instalá-lo (veja "Instalar app" na barra de menu, quando disponível) para usá-lo offline, como um aplicativo.',
    licenseTitle:   'Licença',
  },
};

let currentLang = 'en';

// Format a number with the decimal separator of the current language (0.97 / 0,97).
function fmtNum(v, digits) {
  return Number(v).toLocaleString(currentLang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

// Translate a code string. {name} placeholders are filled from vars.
function t(key, vars = {}) {
  const s = I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
}

// [attribute that holds the key, what it translates]
const I18N_TARGETS = [
  ['data-i18n',       'text'],
  ['data-i18n-html',  'html'],
  ['data-i18n-title', 'title'],
  ['data-i18n-aria',  'aria-label'],
  ['data-i18n-alt',   'alt'],
];
const i18nEnglish = new WeakMap(); // element -> { target: English value read from the page }

function applyI18n(root = document) {
  for (const [attr, target] of I18N_TARGETS) {
    root.querySelectorAll(`[${attr}]`).forEach(el => {
      let en = i18nEnglish.get(el);
      if (!en) i18nEnglish.set(el, en = {});
      const read  = () => target === 'text' ? el.textContent : target === 'html' ? el.innerHTML : el.getAttribute(target);
      const write = v  => target === 'text' ? (el.textContent = v) : target === 'html' ? (el.innerHTML = v) : el.setAttribute(target, v);
      if (!(target in en)) en[target] = read();
      const key = el.getAttribute(attr);
      write(currentLang === 'en' ? en[target] : (I18N[currentLang]?.[key] ?? en[target]));
    });
  }
}

function detectLang() {
  try {
    const saved = localStorage.getItem('canopeo-lang');
    if (saved && I18N_LANGS[saved]) return saved;
  } catch (_) {}
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return I18N_LANGS[nav] ? nav : 'en';
}

// Switch language, remember it, and let the app refresh text it builds itself.
function setLang(lang) {
  currentLang = I18N_LANGS[lang] ? lang : 'en';
  document.documentElement.lang = currentLang;
  try { localStorage.setItem('canopeo-lang', currentLang); } catch (_) {}
  applyI18n();
  document.dispatchEvent(new CustomEvent('langchange', { detail: currentLang }));
}
