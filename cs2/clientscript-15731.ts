//
function script15731(int0: number, int1: number): number {
    var string0 = "";
    var string1 = "";
    var string2 = "";
    var string3 = "";
    var string4 = "";
    var string5 = "";
    var int2 = 0;
    var string6 = "";
    [string0, string1, string2, string3, string4, string5, int2, string6] = SHOP_GETPRODUCTDETAILS(int0, int1);
    if ((strcmp(string1, "") == 0)) {
        return 0;
    };
    var int3 = -1;
    int3 = script16590(PLATFORMTYPE(), string1);
    if ((int3 == -1)) {
        return 0;
    };
    var int4 = SHOP_ISPRODUCTAVAILABLE(int0, int1);
    if ((script15747(int4, int3) == 0)) {
        return 0;
    };
    var string7 = script20546(int3);
    if ((STRING_LENGTH(string7) > 0)) {
        string0 = string7;
    };
    script15938(54263814, UI_GETCATEGORY(IF_GETNEXTSUBID(comp(828, 6))), UI_GETDYNID(IF_GETNEXTSUBID(comp(828, 6))), 0, 0, 1, 0, 176, 176, 0, 0);  // mobile_shop_hard_currency:packages
    CC_SETONOP(callback(script15739, string0, string3, int3, string1, int0, script3921(int1)));
    CC_SETOP(1, "Buy");
    stack(54263814);
    stack(string0);
    stack(int3);
    script21263();
    script20616(string3, 1, dbrow_getfield(int3, 499984, 0), 0, 6, 6, 1, 1, 1, 0, 0, callback(script0), 0, 0);
    return 1;
}