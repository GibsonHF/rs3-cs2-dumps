//
function script15748(string0: string): void {
    var int0 = -1;
    int0 = script16590(PLATFORMTYPE(), string0);
    if ((int0 == -1)) {
        return;
    };
    if ((dbrow_getfield(int0, 500048, 0) == 1)) {
        varclient_6911 = 1;
        varclient_8608 = true;
    };
    switch (int0) {
        case 3916: {
            varclient_6893 = 1;
            break;
        }
        case 3917: {
            varclient_6894 = 1;
            break;
        }
        case 3918: {
            varclient_6895 = 1;
            break;
        }
        case 4469: {
            varclient_6963 = (varplayer_3079 + 365);
            break;
        }
        case 4969: {
            varclient_7037 = 1;
            break;
        }
        case 7081: {
            varclient_7114 = 1;
            break;
        }
        case 7082: {
            varclient_7115 = 1;
            break;
        }
        case 7083: {
            varclient_7116 = 1;
            break;
        }
        case 7541:
        case 12787:
        case 7542: {
            varclient_7156 = 1;
            break;
        }
        case 5038:
        case 12990: {
            varclient_7353 = 1;
            break;
        }
        case 12991: {
            varclient_7354 = 1;
            break;
        }
        case 12992: {
            varclient_7355 = 1;
            break;
        }
        case 12993: {
            varclient_7356 = 1;
            break;
        }
        case 13932:
        case 13931: {
            varclient_7790 = 1;
            break;
        }
        case 14798: {
            varclient_8290 = 1;
            break;
        }
        case 14944:
        case 14943: {
            varclient_8295 = 1;
            break;
        }
        case 15124: {
            varclient_8296 = 1;
            break;
        }
        case 15125: {
            varclient_8297 = 1;
            break;
        }
        case 15126: {
            varclient_8298 = 1;
            break;
        }
        case 15549: {
            varclient_8306 = 1;
            break;
        }
        case 15550: {
            varclient_8307 = 1;
            break;
        }
        case 15551: {
            varclient_8308 = 1;
            break;
        }
        case 15552: {
            varclient_8309 = 1;
            break;
        }
        case 15553: {
            varclient_8310 = 1;
            break;
        }
        case 15554: {
            varclient_8311 = 1;
            break;
        }
        case 17081:
        case 17082: {
            varclient_8340 = 1;
            break;
        }
        case 2014:
        case 2015:
        case 2016: {
            varclient_8609 = 1;
            break;
        }
    };
    return;
}