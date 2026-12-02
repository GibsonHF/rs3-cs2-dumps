//
function script21319(): void {
    var int0 = WORLDMAP_LISTELEMENT_START(1609728, 0, 4, 0);
    if ((varbitclient_14902 > 0)) {
        int0 = IF_SETPLAYERHEAD_SELF(int0, WORLDMAP_LISTELEMENT_START(1609808, varbitclient_14902, 3, 0));
    };
    if ((varbitclient_14900 > 0)) {
        int0 = IF_SETPLAYERHEAD_SELF(int0, WORLDMAP_LISTELEMENT_START(1609776, varbitclient_14900, 3, 0));
    };
    if ((varbitclient_14898 > 0)) {
        int0 = IF_SETPLAYERHEAD_SELF(int0, WORLDMAP_LISTELEMENT_START(1609792, varbitclient_14898, 3, 0));
    };
    if ((STRING_LENGTH(varclient_8558) > 0)) {
        int0 = IF_SETPLAYERHEAD_SELF(int0, IF_SETONDROPDOWNSELECT(1609744, varclient_8558, 0));
    };
    stack(int0);
    return;
}