//
function script21346(): void {
    if ((IF_GETWIDTH(comp(870, 6)) <= 0)) {  // trh56_dragon_pendant_metalic_abilities:ability_name1
        return;
    };
    if ((varbitclient_14896 == 1)) {
        IF_SETGRAPHIC(1 as graphic, comp(870, 33));
    } else {
        IF_SETGRAPHIC(0 as graphic, comp(870, 33));
    };
    if (((((int1 == 0) || (int1 == 1)) || (int1 == 4)) || (int1 == 10))) {
        varplayer_13772 = 0;
    };
    script21349();
    varclient_8561 = int0;
    var int2 = 57016357;
    script3811();
    var int3 = [];
    var int4 = -1;
    stack(int3);
    script3816(int0);
    [int4, int0] = [];
    if ((int0 != varbitclient_14888)) {
        varbitclient_14888 = int0;
    };
    stack(int4);
    script21348();
    stack(int3);
    script21350();
    stack(int1);
    script21332();
    if (BRANCH_EQUALS(1)) {
        CC_DELETEALL(int2);
    };
    stack(int2);
    stack(int4);
    stack(int1);
    script21354();
    return;
}