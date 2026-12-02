//
function script21441(): void {
    stack(int0);
    stack(int1);
    script21380();
    if (BRANCH_EQUALS(0)) {
        return;
    };
    stack(11011);
    stack(int2);
    script21447();
    if ((CC_FIND(int0, int1) == 1)) {
        CC_SETENABLED(false);
        CC_BUTTON_SETTOGGLED(true);
    };
    return;
}