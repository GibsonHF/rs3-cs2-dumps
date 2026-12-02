//
function script21377(): void {
    var int0 = IF_GETWIDTH(comp(870, 10));  // trh56_dragon_pendant_metalic_abilities:ability_name2
    if ((int0 > varbitclient_14910)) {
        int0 = MAX(varbitclient_14910, (int0 - 20));
    } else if ((int0 < varbitclient_14910)) {
        int0 = MIN(varbitclient_14910, (int0 + 20));
    };
    varbitclient_14909 = int0;
    IF_SETSIZE(int0, 0, 0, 1, comp(870, 10));  // trh56_dragon_pendant_metalic_abilities:ability_name2
    stack(varbitclient_14888);
    stack(7);
    script21346();
    if (((int0 == varbitclient_14910) && (IF_FIND(comp(870, 10)) == 1))) {  // trh56_dragon_pendant_metalic_abilities:ability_name2
        if ((cc_getparam(8060) >= 5)) {
            IF_SETONTIMER(callback(), comp(870, 5));  // trh56_dragon_pendant_metalic_abilities:ability_icon1
            cc_setparam(8060, 0);
        } else {
            cc_setparam(8060, (cc_getparam(8060) + 1));
        };
    };
    return;
}