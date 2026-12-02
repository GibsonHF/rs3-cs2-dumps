//
function script21784(): void {
    if (((IF_FIND(comp(1843, 251) /*mtxmgt_store:ragdolls_layer*/) == 0) || (IF_FIND(comp(1843, 263) /*mtxmgt_store:preview_bg_layer*/) == 0))) {
        stack(0);
        return;
    };
    if (((IF_GETWIDTH(comp(1843, 263)) <= (2 * 2)) || (IF_GETHEIGHT(comp(1843, 263)) <= (2 * 2)))) {  // mtxmgt_store:preview_bg_layer
        stack(0);
        return;
    };
    var int0 = IF_GETWIDTH(comp(1843, 251));  // mtxmgt_store:ragdolls_layer
    var int1 = MODULO((4 - MODULO(int0, 4)), 4);
    if ((int1 < 3)) {
        int1 = (int1 + 4);
    };
    int0 = (((int0 + int1) / 4) - int1);
    var int2 = ((IF_GETHEIGHT(comp(1843, 251)) - int1) / 2);  // mtxmgt_store:ragdolls_layer
    if (((int0 > (2 * 2)) && (int2 > (2 * 2)))) {
        stack(1);
        return;
    };
    stack(0);
    return;
}