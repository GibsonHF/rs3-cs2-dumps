//
function script15233(int0: number): void {
    var int1 = 15193;
    switch (CLIENTOPTION_GET(34)) {
        case 1: {
            int1 = 15206;
            break;
        }
        case 2: {
            int1 = 15207;
            break;
        }
        case 3: {
            int1 = 15208;
            break;
        }
    };
    var string0 = enum_getvalue(0, 36, int1, int0);
    if ((script6431() == 0)) {
        switch (int0) {
            case 509: {
                if ((script6431() == 0)) {
                    OPENURL("billing_core", string0, 1);
                };
                return;
            }
        };
        if ((STRING_LENGTH(string0) > 0)) {
            OPENURLRAW(string0, 0);
        };
    } else if (((script6431() == 1) && (enum_hasoutput(0, 16287 as cs2enum, int0) == 1))) {
        switch (int0) {
            case 509: {
                if ((script6431() == 0)) {
                    OPENURL("billing_core", string0, 1);
                };
                return;
            }
        };
        if ((STRING_LENGTH(string0) > 0)) {
            OPENURLRAW(string0, 0);
        };
    };
    return;
}