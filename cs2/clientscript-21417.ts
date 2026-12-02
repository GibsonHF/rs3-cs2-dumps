//
function script21417(): void {
    if ((CC_FIND(comp(870, 6), 0) == 1)) {  // trh56_dragon_pendant_metalic_abilities:ability_name1
        CC_SETONTIMER(callback());
        CC_DELETEALLNESTED();
        CC_DELETE();
    };
    return;
}