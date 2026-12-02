//
function script15568(int0: number, int1: number, int2: number, int3: number): void {
    IF_SETDRAGGABLE(int0, -1, int1);
    var int4 = (IF_GETWIDTH(int0) - IF_GETWIDTH(int1));
    var int5 = SCALE(int2, 255, int4);
    IF_SETPOSITION(int5, 0, 0, 0, int1);
    int4 = (IF_GETWIDTH(comp(1420, 153) /*acc_create:tool_bar_vol_layer*/) - IF_GETWIDTH(comp(1420, 154) /*acc_create:tool_bar_vol_slider_backing*/));
    int5 = SCALE(int2, 255, int4);
    IF_SETPOSITION(int5, 0, 0, 0, comp(1420, 154));  // acc_create:tool_bar_vol_slider_backing
    if ((int3 == 1)) {
        varclient_1394 = int2;
    };
    return;
}