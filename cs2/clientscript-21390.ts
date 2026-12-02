//
function script21390(): void {
    script3811();
    var int0 = [];
    var int1 = dbrow_getfield(int0, 1601568, varbitclient_14888);
    var int2 = 0;
    var int3 = 0;
    [int2, int3] = dbrow_getfield(int1, 1605744, 0);
    var int4 = script12377(MIN((IF_GETWIDTH(comp(870, 16)) / int2), (IF_GETHEIGHT(comp(870, 16)) / (int3 + 1))), 80, 254);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    if ((MODULO(int4, 2) == 1)) {
        int4 = (int4 + 1);
    };
    stack(21391);
    stack(varbitclient_14908);
    stack(int4);
    stack(0);
    IF_SETONTIMER("iii", 57016337);
    return;
}