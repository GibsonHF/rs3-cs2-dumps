//
function script13901(): void {
    if (((script5918() != 1) && (script1931() == 0))) {
        IF_SETHIDE(true, comp(1925, 0));  // toplevel_v2_combat_bar_mobile_revo:combat_bar_root_wrapper
        return;
    };
    var int0 = script15873();
    var int1 = (int0 + IF_GETX(comp(1924, 4)));  // toplevel_v2_combat_bar_mobile_buttons:revo_bar_start
    var int2 = (((IF_GETWIDTH(comp(1477, 61)) - 250) - 50) + int0);  // toplevel_v2:plugin_build_layer_bottom
    var int3 = varbitplayer_38639;
    if ((script1931() == 1)) {
        int3 = 12;
    };
    var int4 = (6 + (28 * int3));
    var int5 = ((IF_GETX(comp(1477, 61)) + (IF_GETWIDTH(comp(1477, 61)) / 2)) - (int4 / 2));  // toplevel_v2:plugin_build_layer_bottom
    var int6 = MIN(-12, (int2 - (int5 + int4)));
    var int7 = int3;
    var int8 = 0;
    if (((int5 + int6) < int1)) {
        int8 = (int1 - (int5 + int6));
        int7 = MAX(0, (int7 - ((int8 / 28) + MIN(1, MODULO(int8, 28)))));
        int4 = (6 + (28 * int7));
        int6 = (int6 + ((28 * (int3 - int7)) / 2));
    };
    var int9 = 14;
    while ((int9 > 0)) {
        if ((int9 > int7)) {
            IF_SETHIDE(true, enum_getvalue(0, 9, 13332, int9));
        } else {
            IF_SETHIDE(false, enum_getvalue(0, 9, 13332, int9));
        };
        int9 = (int9 - 1);
    };
    IF_SETHIDE(false, comp(1925, 0));  // toplevel_v2_combat_bar_mobile_revo:combat_bar_root_wrapper
    IF_SETSIZE(int4, 34, 0, 0, comp(1925, 13));  // toplevel_v2_combat_bar_mobile_revo:combat_bar_root
    IF_SETPOSITION(int6, 0, 1, 2, comp(1925, 13));  // toplevel_v2_combat_bar_mobile_revo:combat_bar_root
    return;
}