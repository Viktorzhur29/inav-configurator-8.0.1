'use strict';
const path = require('path');
const { GUI, TABS } = require('./../js/gui');
const Settings = require('./../js/settings');
const i18n = require('./../js/localization');

TABS.my_tab = {};

TABS.my_tab.initialize = function (callback) {

    if (GUI.active_tab !== 'my_tab') {
        GUI.active_tab = 'my_tab';
    }

    GUI.load(path.join(__dirname, "my_tab.html"), process_html);

    function process_html() {
        i18n.localize();

        $('.mytab-panel').removeClass('active');
        $('.mytab-panel').first().addClass('active');

        $('.mytab-nav button').removeClass('active');
        $('.mytab-nav button').first().addClass('active');

        $('.mytab-nav').on('click', 'button', function () {
            const target = $(this).data('target');

            // Активная кнопка
            $('.mytab-nav button').removeClass('active');
            $(this).addClass('active');

            // Активная панель
            $('.mytab-panel').removeClass('active');
            $('#' + target).addClass('active');
        });

        GUI.content_ready(callback);
    }
};

TABS.my_tab.cleanup = function (callback) {
    if (callback) callback();
};