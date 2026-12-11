//
function script21469(): void {
    if ((script13749() == 0)) {
        IF_SETHIDE(true, comp(744, 89));  // loginscreen:sso_dropdown
        return;
    };
    unk11627();
    if (BRANCH_NOT(2)) {
        IF_SETHIDE(true, comp(744, 89));  // loginscreen:sso_dropdown
        return;
    };
    unk11653();
    var int0 = [];
    unk11627();
    var int1 = [];
    var int2 = 0;
    var string0 = SSO_DISPLAYNAME();
    var string1 = "";
    var string2 = "";
    var int3 = 0;
    var int4 = -1;
    varclient_8606 = MIN(MAX(varclient_8606, 0), (int0 - 1));
    if ((IF_FIND(comp(744, 89)) == 1)) {  // loginscreen:sso_dropdown
        IF_SETHIDE(false, comp(744, 89));  // loginscreen:sso_dropdown
        unk11058();
        while ((int2 < int0)) {
            stack(int2);
            unk11711();
            [string1, string2, int3] = [];
            stack(string1);
            stack(string2);
            script21470();
            string1 = [];
            if ((int3 == 1)) {
                CC_LIST_ADDENTRY(int2, string1, 23835);
            } else {
                CC_LIST_ADDENTRY(int2, string1, 23837);
            };
            int2 = (int2 + 1);
        };
        script21466();
        CC_LIST_SETISSELECTED(varclient_8606, 1, 0);
    };
    return;
}