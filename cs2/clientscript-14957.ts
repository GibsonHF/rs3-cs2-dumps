//
function script14957(int0: number): string {
    var string0 = "";
    var string1 = "";
    var int1 = 0;
    var int2 = -1;
    var int3 = -1;
    string0 = `${TOSTRING_LOCALISED(INV_TOTAL(885 as inv, int0), 1)} x ${OC_NAME(int0)}`;
    var int4 = item_getparam(int0, 6659);
    if ((int4 != -1 as dbrow)) {
        if ((STAT_BASE(27 as stat) < dbrow_getfield(int4, 360512, 0))) {
            string0 = `${string0}<br><br><col=FF0000>Requires: ${TOSTRING_LOCALISED(dbrow_getfield(int4, 360512, 0), 1)} Archaeology</col>`;
        } else {
            string0 = `${string0}<br><br>Requires: ${TOSTRING_LOCALISED(dbrow_getfield(int4, 360512, 0), 1)} Archaeology`;
        };
        if ((dbrow_getfield(int4, 360464, 0) == 2)) {
            int1 = db_find_with_count(352528, int4, 0);
            int3 = (int3 + 1);
            while ((int3 < int1)) {
                int2 = dbrow_findnext();
                if ((int2 != -1)) {
                    string1 = strconcat(string1, `<br>- ${dbrow_getfield(int2, 352288, 0)}`);
                };
            };
            string0 = `${string0}<br><br>Material cache locations:${string1}`;
        };
    };
    return string0;
}