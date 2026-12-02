//
function script21349(): void {
    var int0 = varbitclient_14909;
    script21426();
    var int1 = [];
    IF_SETSIZE(int0, 0, 0, 1, comp(870, 10));  // trh56_dragon_pendant_metalic_abilities:ability_name2
    IF_SETPOSITION((int0 + 4), 0, 0, 1, comp(870, 11));  // trh56_dragon_pendant_metalic_abilities:ability_desc2
    IF_SETSIZE((((int0 + 4) + int1) + 4), 0, 1, 1, comp(870, 11));  // trh56_dragon_pendant_metalic_abilities:ability_desc2
    IF_SETSIZE(int1, 0, 0, 1, comp(870, 19));
    IF_SETSIZE(0, 0, 1, 1, comp(870, 29));
    if ((script6431() == 1)) {
        IF_SETSIZE(54, 36, 0, 0, comp(870, 7));  // trh56_dragon_pendant_metalic_abilities:ability_desc1
        IF_SETSIZE(0, 40, 1, 1, comp(870, 8));  // trh56_dragon_pendant_metalic_abilities:ability2
        IF_SETSIZE(0, 40, 1, 1, comp(870, 9));  // trh56_dragon_pendant_metalic_abilities:ability_icon2
    } else {
        IF_SETSIZE(54, 24, 0, 0, comp(870, 7));  // trh56_dragon_pendant_metalic_abilities:ability_desc1
        IF_SETSIZE(0, 28, 1, 1, comp(870, 8));  // trh56_dragon_pendant_metalic_abilities:ability2
        IF_SETSIZE(0, 28, 1, 1, comp(870, 9));  // trh56_dragon_pendant_metalic_abilities:ability_icon2
    };
    IF_SETSIZE(0, 0, 1, 1, comp(870, 12));  // trh56_dragon_pendant_metalic_abilities:ability3
    IF_SETSIZE(0, 0, 1, 1, comp(870, 21));
    return;
}