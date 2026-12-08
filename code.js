figma.showUI(__html__, { width: 420, height: 650, themeColors: false });

figma.clientStorage.getAsync('unit').then(function (unit) {
  figma.ui.postMessage({ type: 'init', unit: unit || 'mm' });
}).catch(function () {
  figma.ui.postMessage({ type: 'init', unit: 'mm' });
});

figma.ui.onmessage = function (msg) {
  if (msg.type === 'save-unit') {
    figma.clientStorage.setAsync('unit', msg.unit);
    return;
  }

  if (msg.type === 'create') {
    var w = Number(msg.width);
    var h = Number(msg.height);

    if (!(w > 0) || !(h > 0)) {
      figma.notify('Укажите положительные ширину и высоту');
      return;
    }

    try {
      var frame = figma.createFrame();
      frame.resize(w, h);
      frame.name = msg.name || 'Frame';
      frame.clipsContent = true;

      var c = figma.viewport.center;
      frame.x = Math.round(c.x - w / 2);
      frame.y = Math.round(c.y - h / 2);

      figma.currentPage.appendChild(frame);
      figma.currentPage.selection = [frame];
      figma.viewport.scrollAndZoomIntoView([frame]);

      figma.notify('Создан фрейм: ' + frame.name);
    } catch (e) {
      figma.notify('Не удалось создать фрейм: ' + e.message, { error: true });
    }
  }
};
