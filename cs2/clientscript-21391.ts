//
function script21391(): void {
    var int2 = (int2 + 1);
    var int3 = varbitclient_14908;
    if ((varbitclient_14908 > int1)) {
        int3 = MAX((varbitclient_14908 - 6), int1);
    } else if ((varbitclient_14908 < int1)) {
        int3 = MIN((varbitclient_14908 + 6), int1);
    };
    if ((int3 != varbitclient_14908)) {
        varbitclient_14908 = int3;
        stack(varbitclient_14888);
        stack(6);
        script21346();
    };
    if ((varbitclient_14908 == int1)) {
        varbitclient_14908 = int1;
        stack(varbitclient_14888);
        stack(6);
        script21346();
        IF_SETONTIMER(callback(), comp(870, 17));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_close_button
        return;
    };
    stack(21391);
    stack(int0);
    stack(int1);
    stack(int2);
    IF_SETONTIMER("iii", 57016337);
    return;
}