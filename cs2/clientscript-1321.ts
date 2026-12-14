//
function script1321(int0: number): void {
    var int1 = comp(1924, 192);  // toplevel_v2_combat_bar_mobile_buttons:bar_selection_content_layer
    var int2 = -1;
    if ((IF_FIND(int1) == 1)) {
        int2 = cc_getparam(7486);
    };
    if ((script8584(int2) == 1)) {
        script11429();
        return;
    };
    if (((int2 > 0) && (CC_FIND(int1, ((int2 - 1) * 2)) == 1))) {
        CC_SETGRAPHIC(22382 as graphic);
    };
    if ((CC_FIND(int1, ((int0 - 1) * 2)) == 1)) {
        CC_SETGRAPHIC(22486 as graphic);
    };
    script1361(126091448);
    return;
}