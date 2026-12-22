/* Engine and features carried over from the original Guitar Learning Lab (single-file version).
   Kept as one classic script so its functions stay global; the new app (js/app/*.js) builds on them. */

if(!Array.prototype.at){ Object.defineProperty(Array.prototype,"at",{value:function(n){ n=Math.trunc(n)||0; if(n<0) n+=this.length; return this[n]; },configurable:true,writable:true}); }
const GLYPH = {"gclef8": "M376 415C374 427 376 428 382 434C398 449 419 470 438 491C522 583 572 702 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C233 498 164 437 112 373C43 287 0 194 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -556 166 -645 294 -657C276 -668 266 -686 266 -709C266 -724 270 -736 278 -746C283 -753 285 -755 273 -760C241 -773 228 -795 228 -819C228 -852 252 -878 306 -878C355 -878 397 -853 397 -807C397 -789 393 -776 381 -763C374 -755 372 -753 384 -747C411 -733 421 -712 421 -694C421 -674 411 -657 390 -648C452 -629 519 -579 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 792 497 728 419 650C403 634 379 611 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182ZM351 -657C375 -657 383 -673 383 -689C383 -706 376 -723 359 -735C355 -738 352 -738 344 -733C321 -715 313 -706 313 -692C313 -670 329 -657 351 -657ZM295 -773C300 -770 303 -771 310 -776C342 -801 350 -808 350 -823C350 -849 331 -863 307 -863C277 -863 267 -843 267 -825C267 -809 274 -786 295 -773Z", "gclef": "M376 415C374 427 376 428 382 434C398 449 419 470 438 491C522 583 572 702 572 815C572 902 548 988 507 1048C492 1070 466 1098 455 1098C441 1098 410 1072 390 1050C316 968 292 843 292 739C292 681 299 616 306 575C308 563 309 561 297 551C233 498 164 437 112 373C43 287 0 194 0 87C0 -87 119 -252 364 -252C387 -252 413 -250 433 -246C444 -244 446 -243 448 -255C460 -322 475 -409 475 -456C475 -604 375 -622 316 -622C262 -622 236 -606 236 -593C236 -586 245 -583 268 -576C299 -567 335 -540 335 -482C335 -427 300 -380 239 -380C172 -380 132 -433 132 -495C132 -560 171 -658 322 -658C389 -658 519 -628 519 -458C519 -401 501 -306 490 -244C488 -232 489 -233 503 -227C604 -187 671 -102 671 11C671 139 577 252 430 252C404 252 404 252 401 270ZM470 943C503 943 530 916 530 861C530 792 497 728 419 650C403 634 379 611 356 591C349 585 345 586 343 599C339 625 337 659 337 691C337 847 409 943 470 943ZM361 262C364 243 364 244 346 238C258 208 201 129 201 44C201 -46 248 -110 316 -133C324 -136 336 -139 343 -139C351 -139 355 -134 355 -128C355 -121 347 -118 340 -115C298 -97 268 -54 268 -8C268 49 307 92 368 109C384 113 386 112 388 101L438 -197C440 -208 439 -208 424 -211C408 -214 388 -216 368 -216C193 -216 80 -119 80 20C80 79 90 158 173 252C233 319 279 356 326 394C336 402 338 401 340 390ZM430 103C428 115 429 118 441 117C522 110 589 42 589 -46C589 -109 551 -160 495 -188C483 -194 481 -194 479 -182Z", "sharp": "M237 118C244 121 249 129 249 135V206C249 211 246 214 242 214C240 214 239 214 237 213C237 213 217 205 212 204C205 204 198 209 198 217V339C198 345 192 350 184 350C174 350 168 345 168 339V209C167 199 164 186 155 180C143 173 109 159 92 155C83 155 80 167 80 175V295C80 301 73 306 66 306C56 306 50 301 50 295V160C50 146 44 136 38 133C32 130 12 122 12 122C5 120 0 112 0 106V35C0 29 3 26 8 26C9 26 11 27 12 27C12 27 27 33 34 37C35 37 36 38 37 38C44 38 50 28 50 20V-79C50 -90 45 -99 39 -102C33 -104 12 -113 12 -113C5 -115 0 -123 0 -129V-200C0 -206 3 -209 8 -209C9 -209 11 -208 12 -208C12 -208 26 -202 35 -199C36 -198 37 -198 38 -198C45 -198 50 -209 50 -214V-337C50 -343 56 -348 63 -348C73 -348 80 -343 80 -337V-198C80 -185 85 -178 90 -176L151 -151C152 -151 154 -150 155 -150C163 -150 168 -162 168 -168V-293C168 -299 174 -304 181 -304C192 -304 198 -299 198 -293V-151C198 -143 202 -131 209 -128C216 -125 237 -117 237 -117C244 -114 249 -106 249 -100V-29C249 -24 246 -21 242 -21C240 -21 239 -21 237 -22L211 -32C205 -32 198 -26 198 -14V79C198 86 203 105 211 108ZM168 -45C162 -65 115 -85 92 -85C86 -85 81 -83 80 -80C78 -76 77 -54 77 -30C77 1 78 36 80 44C82 61 128 82 153 82C160 82 166 80 168 76C170 71 172 46 172 19C172 -8 170 -36 168 -45Z", "flat": "M12 -170C15 -174 18 -175 21 -175C24 -175 27 -173 27 -173C57 -156 81 -129 106 -112C195 -50 226 11 226 57C226 114 182 150 136 153C129 153 122 152 115 150C104 147 92 143 81 136C75 131 64 122 59 122C57 122 56 122 54 123C47 126 43 133 43 140C44 162 50 402 50 422C50 433 41 439 31 439C17 439 1 429 0 411C0 411 4 -160 12 -170ZM47 -81C47 -81 44 -21 44 19C44 35 45 47 46 51C50 63 76 85 90 93C99 98 108 100 116 100C126 100 135 96 141 89C151 78 157 61 157 42C157 24 152 3 140 -18C127 -42 98 -74 68 -93C64 -95 61 -96 58 -96C49 -96 47 -86 47 -81Z", "natural": "M141 181C139 181 138 180 137 180C137 180 73 157 47 157C41 157 37 158 37 162V329C37 336 31 341 25 341H12C5 341 0 336 0 329V-186C0 -192 3 -195 8 -195C9 -195 11 -194 12 -194C12 -194 14 -194 15 -193C29 -187 85 -163 114 -163C124 -163 131 -166 131 -174V-323C131 -330 136 -335 143 -335H156C162 -335 168 -330 168 -323V179C168 184 164 187 160 187C159 187 157 187 156 186ZM37 39C37 53 98 79 122 79C128 79 131 78 131 74V-29C131 -47 74 -70 49 -70C42 -70 37 -68 37 -64Z", "head": "M97 -125C186 -125 295 -43 295 42C295 93 255 125 198 125C88 125 0 44 0 -42C0 -94 43 -125 97 -125Z", "whole": "M216 125C83 125 0 70 0 2C0 -65 57 -125 206 -125C370 -125 422 -68 422 2C422 73 309 125 216 125ZM111 63C122 98 159 103 190 103C259 103 314 29 314 -31C314 -38 313 -44 312 -50C307 -75 293 -92 268 -98C258 -101 247 -102 237 -102C228 -102 220 -101 211 -98C194 -93 178 -84 164 -72C156 -65 149 -58 143 -50C123 -27 108 7 108 39C108 47 109 55 111 63Z", "half": "M97 -125C262 -125 295 9 295 42C295 93 254 125 196 125C47 125 0 10 0 -42C0 -95 42 -125 97 -125ZM173 -46C128 -76 97 -87 75 -87C54 -87 42 -76 35 -64C32 -58 29 -51 29 -44C29 -22 51 5 120 45C170 74 201 84 221 84C240 84 251 75 258 63C261 57 264 51 264 44C264 24 243 0 173 -46Z", "rw": "M282 -109V-17C282 -2 270 9 256 9H26C11 9 0 -2 0 -17V-109C0 -123 11 -135 26 -135H256C270 -135 282 -123 282 -109Z", "rh": "M282 24V116C282 131 270 142 256 142H26C11 142 0 131 0 116V24C0 10 11 -2 26 -2H256C270 -2 282 10 282 24Z", "rq": "M78 -38C94 -58 108 -77 121 -98C123 -102 127 -110 127 -112C127 -113 127 -115 126 -116C124 -120 120 -121 115 -121C111 -121 103 -119 99 -118C94 -118 88 -115 83 -115C40 -115 1 -158 1 -211C1 -261 44 -310 117 -366C125 -372 135 -375 143 -375C150 -375 157 -373 158 -369C159 -366 160 -364 160 -362C160 -353 152 -345 144 -338C131 -338 120 -311 118 -302C115 -294 114 -285 114 -276C114 -245 129 -210 161 -204C166 -203 171 -203 177 -203C206 -203 239 -214 255 -220C256 -220 257 -221 258 -221C261 -222 263 -222 265 -222C268 -222 270 -221 270 -218C270 -206 244 -173 233 -161C195 -115 164 -78 164 -22C164 -18 165 -13 165 -9C169 49 205 97 231 138C234 143 235 148 235 153C235 163 231 172 231 172C231 172 83 348 66 365C61 370 54 373 48 373C38 373 28 366 28 352C28 347 29 342 32 336C36 325 93 274 93 202C93 165 78 122 33 75C23 65 19 54 19 46C19 32 29 22 29 22Z", "re": "M134 107C134 144 104 174 67 174C30 174 0 144 0 107C0 86 12 68 27 56C36 50 45 45 55 43C63 41 72 39 81 39C95 39 109 42 120 46C134 50 143 54 156 61C158 62 160 62 161 62C165 62 166 58 166 53C166 50 166 46 165 42C162 27 90 -172 72 -238C72 -250 95 -251 101 -251C112 -251 126 -249 136 -241C139 -239 237 112 237 112C241 130 246 146 247 151C247 161 237 166 235 167C233 167 230 167 224 163C217 157 167 97 134 97Z", "ts4": "M362 -74V140C362 148 361 157 350 157C341 157 336 155 330 148L235 33C231 28 226 22 226 10V-74H91C171 -6 331 221 334 232C334 234 335 235 335 237C335 245 328 251 320 251C311 251 270 249 252 249C234 249 189 251 181 251C172 251 158 248 158 232C158 108 60 -31 30 -73L24 -81C24 -82 23 -83 23 -84C21 -88 20 -92 20 -95C20 -105 28 -112 40 -112H226V-175C226 -202 204 -210 186 -210C170 -210 163 -219 163 -229C163 -239 167 -250 182 -250H395C405 -250 415 -243 415 -229C415 -215 403 -209 393 -209C383 -209 362 -203 362 -171V-112H435C445 -112 450 -105 450 -93C450 -81 446 -74 435 -74Z", "flagUp": "M238 -790C238 -790 264 -695 264 -617C264 -492 212 -374 149 -274C98 -195 56 -109 40 -13C37 3 29 9 19 9C8 9 0 6 0 -6V-245C66 -257 161 -393 197 -478C212 -512 221 -569 221 -628C221 -673 214 -720 197 -765C195 -771 194 -776 194 -780C194 -796 204 -805 210 -809C211 -810 213 -810 215 -810C222 -810 234 -804 238 -790Z", "flagDown": "M240 760C254 718 261 668 261 623C261 564 236 480 221 446C184 362 134 281 0 236V1C0 -9 8 -14 16 -14C25 -14 38 -8 40 8C57 103 131 190 182 269C245 368 306 487 306 612C306 690 286 761 278 793C275 804 269 808 262 808C250 808 237 796 237 777C237 772 238 766 240 760Z", "ts0": "M450 0C450 139 354 251 235 251C116 251 20 139 20 0C20 -138 116 -250 235 -250C354 -250 450 -138 450 0ZM235 220C276 220 310 125 310 7C310 -110 276 -205 235 -205C193 -205 160 -110 160 7C160 125 193 220 235 220Z", "ts1": "M24 13C24 13 20 7 20 0C20 -5 23 -11 31 -14C35 -15 39 -16 40 -16C50 -16 54 -7 54 -7C54 -7 97 62 108 81C112 88 116 91 118 91C122 91 124 83 124 77V-181C124 -204 101 -219 80 -219C73 -219 63 -222 63 -234C63 -245 72 -250 85 -250H298C314 -250 314 -234 314 -234C314 -234 314 -219 299 -219C285 -219 267 -201 267 -184V228C267 244 261 250 247 251C233 251 208 247 195 247C176 247 158 248 143 250C141 250 139 251 138 251C128 251 124 241 120 232Z", "ts2": "M421 -91C421 -79 416 -77 409 -77C401 -77 398 -81 396 -87C396 -88 395 -89 395 -90C385 -114 377 -133 356 -133C351 -133 346 -132 339 -130C326 -125 319 -124 309 -119C289 -111 242 -95 201 -95C188 -95 175 -97 164 -101C186 -65 271 -35 293 -29C308 -25 350 -17 383 10C407 29 426 58 426 102C426 149 406 183 380 205C329 248 251 254 229 254C202 254 168 253 142 247C107 240 72 219 48 191C31 170 20 145 20 118C20 104 23 90 29 75C44 44 75 20 111 20C172 20 181 83 181 108C181 168 112 171 112 191C114 205 132 229 191 229C280 229 281 162 281 133C281 95 269 60 247 31C211 -17 183 -41 134 -71C79 -106 40 -155 23 -218C23 -220 22 -222 22 -224C22 -235 29 -248 40 -255C43 -257 46 -257 48 -257C70 -257 82 -196 141 -196C181 -196 196 -250 285 -250C328 -250 405 -246 421 -91Z", "ts3": "M213 248C208 248 203 249 198 249C112 249 26 192 26 139C26 106 45 62 107 58H112C156 58 178 90 178 123V131C175 168 150 170 145 172C140 174 125 172 125 186V190C127 207 158 215 167 215C252 215 260 162 260 138V131C260 57 201 28 138 25C128 24 114 19 114 8C114 -4 131 -4 139 -4C254 -4 263 -82 263 -95C263 -201 209 -213 187 -213C183 -213 179 -212 178 -212C170 -211 151 -211 150 -196V-191C150 -169 172 -154 173 -125C173 -115 172 -104 168 -94C157 -69 128 -53 101 -53C97 -53 94 -53 90 -54C73 -57 54 -67 42 -80C25 -95 20 -119 20 -141C22 -219 93 -249 191 -251H200C299 -251 401 -200 401 -112V-105C400 -91 398 -77 392 -64C388 -54 381 -44 373 -35C367 -27 359 -20 349 -14L328 -2L295 7C290 8 287 8 285 12C284 14 284 15 284 17C284 21 285 25 288 26C299 29 310 30 319 35C334 42 347 49 358 62C374 80 380 103 380 126C380 218 255 245 213 248Z", "ts5": "M76 59C76 59 80 115 81 124C82 132 87 137 96 137H100C110 135 157 128 198 128C337 128 342 208 342 224C342 237 339 245 328 245C315 245 237 236 205 236C173 236 87 244 70 246C52 246 47 237 46 229L35 7V5C35 -8 45 -10 55 -10C65 -10 66 -1 77 10C87 20 111 43 145 43C179 43 248 24 248 -87C248 -197 189 -211 163 -211C155 -211 147 -211 140 -208C135 -205 129 -201 128 -194C128 -187 135 -183 140 -180C163 -166 178 -141 178 -113C178 -69 143 -35 100 -35C46 -35 24 -74 21 -109C20 -115 20 -121 20 -127C20 -210 74 -251 197 -251C317 -251 383 -177 383 -87C383 4 309 78 218 78C160 78 117 68 85 49C83 48 81 48 80 48C76 48 76 52 76 55Z", "ts6": "M260 100C272 88 289 83 305 83C313 83 322 85 330 87C361 95 385 127 385 159C385 163 385 166 384 170C379 203 351 227 321 238C297 248 268 251 242 251C166 250 95 213 59 145C37 103 20 50 20 3V-1C21 -47 29 -99 51 -139C72 -177 106 -218 145 -235C170 -246 200 -249 225 -249C270 -249 320 -242 356 -213C391 -185 414 -140 414 -95C414 -39 384 -5 352 19C325 39 294 50 263 50C231 50 198 38 172 15C170 13 168 13 166 13C160 13 157 21 157 37C160 222 219 227 240 227C260 227 273 222 273 212C273 198 254 186 248 174C243 165 241 155 241 145C241 130 246 115 256 104C257 102 259 101 260 100ZM222 2C254 2 281 -48 281 -110C281 -172 254 -222 222 -222C190 -222 164 -172 164 -110C164 -48 190 2 222 2Z", "ts7": "M421 204C421 231 421 244 404 244C403 244 387 240 383 233C376 221 362 164 337 164C312 164 265 249 182 249C124 249 109 226 95 213C81 200 75 196 68 195C60 195 47 209 42 219C40 223 35 226 30 226C25 226 20 223 20 214V49C20 49 21 33 31 33C39 33 42 42 46 53C56 78 69 136 114 136C154 136 202 61 260 61C288 61 302 76 310 82C313 84 317 86 319 86C323 86 325 83 326 77C326 49 249 -7 189 -78C151 -122 120 -180 120 -219C120 -240 120 -250 139 -250C157 -250 179 -241 204 -241C229 -241 276 -250 286 -250C296 -250 302 -242 302 -213C302 -46 421 97 421 200Z", "ts8": "M334 36C370 59 394 92 394 142C394 244 247 259 220 259C104 259 25 206 25 122C25 53 64 16 112 -11C60 -36 20 -69 20 -132C20 -219 110 -259 209 -259C309 -259 416 -216 416 -81C416 -21 381 12 334 36ZM282 59C202 87 117 104 117 167C117 209 174 230 218 230C250 230 335 214 335 144C335 104 315 78 282 59ZM205 -226C138 -226 77 -192 77 -127C77 -87 112 -50 156 -33C229 -65 303 -86 303 -152C303 -192 272 -226 205 -226Z", "ts9": "M174 -98C162 -86 145 -81 129 -81C121 -81 112 -83 104 -85C73 -93 49 -125 49 -157C49 -161 49 -164 50 -168C55 -201 83 -225 113 -236C137 -246 166 -249 192 -249C268 -248 339 -211 375 -143C397 -101 414 -48 414 -1V3C413 49 405 101 383 141C362 179 328 220 289 237C264 248 234 251 209 251C164 251 114 244 78 215C43 187 20 142 20 97C20 41 50 7 82 -17C109 -37 140 -48 171 -48C203 -48 236 -36 262 -13C264 -11 266 -11 268 -11C274 -11 277 -19 277 -35C274 -220 215 -225 194 -225C174 -225 161 -220 161 -210C161 -196 180 -184 186 -172C191 -163 193 -153 193 -143C193 -128 188 -113 178 -102C177 -100 175 -99 174 -98ZM212 0C180 0 153 50 153 112C153 174 180 224 212 224C244 224 270 174 270 112C270 50 244 0 212 0Z", "tsC": "M233 251C203 251 168 243 141 231C52 192 5 85 5 -10C5 -19 5 -28 6 -37C11 -91 37 -142 70 -182C108 -228 163 -249 223 -249C398 -249 424 -90 424 -61C424 -39 413 -39 409 -39C401 -39 394 -40 394 -57C394 -186 284 -216 252 -216C171 -216 128 -137 128 28C128 193 204 227 258 227C310 227 331 203 331 193C331 184 328 171 313 171C273 171 250 128 250 97C250 40 299 22 327 22C327 22 403 25 403 108C403 239 252 251 233 251Z", "tsCut": "M398 -40C394 -40 388 -42 388 -57C388 -185 278 -215 246 -215C236 -215 228 -214 220 -212C216 -211 210 -205 210 -197V199C210 206 228 223 235 224C241 225 247 225 252 225C303 225 325 201 325 191C325 183 322 169 307 169C267 169 244 126 244 95C244 39 293 21 321 21C321 21 397 24 397 107C397 237 246 249 227 249C225 249 228 248 221 248C215 249 210 266 210 271V344C210 352 203 361 192 361C184 361 175 352 175 344V256C175 249 165 240 163 240L136 230C46 191 0 85 0 -10C0 -19 0 -29 1 -38C6 -91 31 -141 66 -182C90 -211 121 -231 156 -240C163 -243 175 -256 175 -265V-342C175 -351 184 -359 192 -359C203 -359 210 -351 210 -342V-263C210 -257 214 -252 221 -249C391 -246 418 -90 418 -59C417 -40 407 -40 402 -40ZM175 -163C175 -172 172 -175 169 -175C167 -175 165 -174 164 -172C137 -134 123 -67 123 26C123 102 139 149 161 180C162 182 163 182 164 182C169 182 175 174 175 166Z", "r16": "M208 111C208 149 178 179 140 179C103 179 72 149 72 111C72 91 84 72 100 60C108 54 118 49 128 46C135 44 143 43 152 43C166 43 182 46 194 50C208 54 217 58 230 65C233 66 235 67 237 67C240 67 242 65 242 60C242 57 241 52 239 45C237 37 193 -101 184 -120C176 -139 149 -151 135 -151C136 -147 136 -144 136 -141C136 -103 105 -73 68 -73C30 -73 0 -103 0 -141C0 -161 12 -180 28 -192C36 -198 45 -203 55 -206C63 -208 71 -209 80 -209C94 -209 110 -206 122 -202C136 -198 142 -195 155 -188C157 -188 159 -190 159 -193C159 -194 158 -195 158 -196L63 -479C63 -480 62 -481 62 -482C62 -490 71 -500 93 -500C122 -500 127 -488 131 -477L247 -96C273 -11 292 56 292 56C292 56 317 144 319 157C319 159 320 160 320 161C320 167 312 171 310 172C305 172 302 170 299 168C292 162 242 102 208 101Z", "flag16Up": "M272 -796C276 -791 279 -734 279 -686V-664C279 -622 268 -581 250 -544C250 -541 249 -539 249 -535C249 -533 249 -531 250 -528C253 -522 275 -462 275 -401C275 -388 274 -377 272 -365C262 -297 236 -269 164 -191C110 -133 54 -117 37 -11C35 0 23 2 17 2C11 2 0 -1 0 -8V-396H5C67 -398 138 -400 207 -540C230 -588 239 -637 239 -689C239 -718 236 -748 231 -778C230 -782 230 -784 230 -787C230 -801 237 -809 244 -811C247 -812 249 -813 252 -813C259 -813 266 -809 272 -796ZM209 -459C193 -434 176 -414 155 -390C108 -336 62 -312 41 -230C40 -229 40 -228 40 -227C40 -223 46 -217 54 -217H62C123 -217 177 -273 210 -322C228 -348 237 -379 237 -411C237 -418 237 -424 236 -431C234 -439 234 -449 229 -457C228 -460 221 -463 216 -463C213 -463 211 -462 209 -459Z", "flag16Down": "M240 786C246 754 249 720 249 687C249 634 240 581 217 533C148 393 67 390 5 388H0V1C0 -4 7 -9 17 -9C24 -9 35 -7 37 4C61 158 258 201 282 358C284 369 285 381 285 394C285 455 263 515 260 521C259 523 259 525 259 528C259 532 260 534 260 537C282 583 291 637 291 691C291 725 287 759 281 790C276 813 269 812 257 812C245 811 237 803 240 786ZM226 456C231 456 238 453 239 449C244 442 244 432 246 424C247 417 247 410 247 404C247 371 238 341 220 315C187 266 123 210 62 210H54C46 210 40 215 40 220C40 221 40 222 41 223C62 305 118 328 165 383C186 406 203 426 219 452C221 455 223 456 226 456Z", "fermata": "M302 221C515 221 558 63 568 25C569 22 569 19 570 18C577 4 581 -3 591 -3C600 -3 605 1 605 11C605 14 605 17 604 21C542 327 333 329 304 329C272 329 65 327 4 21C3 17 3 13 3 10C3 0 8 -3 16 -3C25 -3 30 4 36 18C37 19 38 23 39 27C51 68 96 221 302 221ZM358 52C358 81 333 106 303 106C274 106 249 81 249 52C249 22 274 -3 303 -3C333 -3 358 22 358 52Z", "accent": "M326 105C339 108 339 115 339 123C339 131 339 137 326 141L26 243C22 244 18 245 17 245C8 245 5 239 2 231C1 227 0 224 0 221C0 216 3 211 14 207C14 207 230 134 240 130C245 129 247 126 247 123C247 120 245 118 239 116C228 113 14 40 14 40C3 35 0 30 0 25C0 22 1 19 2 16C5 9 9 1 16 1C17 1 19 1 20 2Z", "trill": "M266 390C262 390 256 388 253 387L204 371C195 368 191 365 187 355L151 267C147 257 146 255 143 255C139 255 133 260 124 264C110 270 97 273 82 273C35 273 0 245 0 203C0 172 21 146 66 146C78 146 91 148 97 148C99 148 100 147 100 145C100 143 99 140 97 135L86 108C75 81 67 61 67 40C67 12 86 -10 124 -10C176 -10 226 32 226 106C226 130 222 152 213 174C211 179 210 181 210 184C210 190 216 195 232 204L238 207C273 228 297 242 316 242C325 242 329 239 329 227C329 217 326 205 323 198L250 17C248 12 247 9 247 6C247 2 250 0 258 0H307C316 0 319 2 323 12L388 174C401 207 433 244 455 244C461 244 465 242 465 238C465 229 443 226 443 198C443 178 458 166 479 166C503 166 521 186 521 221C521 250 506 274 469 274C443 274 422 260 407 243C398 233 397 229 393 229C388 229 392 236 384 251C377 264 362 273 340 273C300 273 262 253 241 242C228 235 222 231 217 231C215 231 214 232 214 234C214 238 217 244 219 249L269 373C271 378 272 381 272 384C272 388 270 390 266 390ZM82 250C94 250 109 246 120 240C129 235 133 231 133 226C133 223 131 218 129 213L125 203C120 190 116 187 103 184C90 181 78 179 68 179C35 179 27 195 27 209C27 227 42 250 82 250ZM189 167C192 167 192 164 194 159C202 141 203 123 203 105C203 61 176 21 147 21C139 21 136 26 136 33C136 41 140 54 144 64C144 65 145 65 183 160C185 165 186 167 189 167Z", "repeatDots": "M50 670C22 670 0 648 0 620C0 593 22 570 50 570C77 570 100 593 100 620C100 648 77 670 50 670ZM50 418C22 418 0 396 0 368C0 340 22 318 50 318C77 318 100 340 100 368C100 396 77 418 50 418Z"};
const SVGNS = "http://www.w3.org/2000/svg";
const OPEN = {1:64, 2:59, 3:55, 4:50, 5:45, 6:40};
const SHARP = ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];
const FLAT  = ["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"];
const LETTERS = ["C","D","E","F","G","A","B"];
const NATPC = [0,2,4,5,7,9,11];
const MAJ = [0,2,4,5,7,9,11];
const FRETS = 17;
/* Storage. Progress, instrument and rig belong to the current user and are kept under "fl-u/<id>/<key>";
   everything else (explorers, songs, notation, display settings) is shared by all users. */
const USER_KEYS = new Set(["stats","heat","days","plan","lesson"].concat(["inst","bstyle","pickpos","gsound","gtone","gtype","groom","rig","rigUser","rigPresetPending","rigTab","onboarded","startLesson","lastLesson","dailyGoal","weekGoal","lessons","events","minutes","planAdds","planDone","planHold","planSet","quizBest","songMastery","reviews","recitals","recitalNext","reflections","earStats","sightLog","sightLv","rhythmLog","scaleBest","bsBest","changesBest","session","lastPlay","remindAt","chat","techLast","ragaLast","allTracks"].map(k=>"ap-"+k)));
const USER_ID = (()=>{ try{
  let list=JSON.parse(localStorage.getItem("fl-users")||"null");
  if(!list || !list.length){   // first run with profiles: move existing progress into the first user
    list=[{id:"u1", name:"", color:0}]; localStorage.setItem("fl-users", JSON.stringify(list)); localStorage.setItem("fl-user", JSON.stringify("u1"));
    USER_KEYS.forEach(k=>{ const v=localStorage.getItem("fl-"+k); if(v!==null){ localStorage.setItem("fl-u/u1/"+k, v); localStorage.removeItem("fl-"+k); } });
  }
  const cur=JSON.parse(localStorage.getItem("fl-user")||"null"); return list.some(u=>u.id===cur)? cur : list[0].id;
}catch(e){ return "u1"; } })();
const store = { mem:{},
  key(k){ return USER_KEYS.has(k)? "u/"+USER_ID+"/"+k : k; },
  get(k, d){ k=this.key(k); try{ const v = localStorage.getItem("fl-"+k); return v===null? (k in this.mem? JSON.parse(this.mem[k]) : d) : JSON.parse(v); }catch(e){ return k in this.mem? JSON.parse(this.mem[k]) : d; } },
  set(k, v){ k=this.key(k); const j=JSON.stringify(v); this.mem[k]=j; try{ localStorage.setItem("fl-"+k, j); }catch(e){} }
};
window.USER_ID=USER_ID; window.USER_KEYS=USER_KEYS;

/* ---------- theory ---------- */
const SCALES = [
  {id:"major", name:"Major (Ionian · Bilawal)", ints:[0,2,4,5,7,9,11], lets:[0,1,2,3,4,5,6], k:0},
  {id:"minor", name:"Natural minor (Aeolian · Asavari)", ints:[0,2,3,5,7,8,10], lets:[0,1,2,3,4,5,6], k:5},
  {id:"harm", name:"Harmonic minor", ints:[0,2,3,5,7,8,11], lets:[0,1,2,3,4,5,6], k:5},
  {id:"mel", name:"Melodic minor (ascending)", ints:[0,2,3,5,7,9,11], lets:[0,1,2,3,4,5,6], k:5},
  {id:"majpent", name:"Major pentatonic (Bhupali)", ints:[0,2,4,7,9], lets:[0,1,2,4,5], k:0},
  {id:"minpent", name:"Minor pentatonic", ints:[0,3,5,7,10], lets:[0,2,3,4,6], k:5},
  {id:"blues", name:"Blues", ints:[0,3,5,6,7,10], lets:[0,2,3,4,4,6], k:5},
  {id:"dorian", name:"Dorian (Kafi)", ints:[0,2,3,5,7,9,10], lets:[0,1,2,3,4,5,6], k:1},
  {id:"phryg", name:"Phrygian (Bhairavi)", ints:[0,1,3,5,7,8,10], lets:[0,1,2,3,4,5,6], k:2},
  {id:"lydian", name:"Lydian (Kalyan · Yaman)", ints:[0,2,4,6,7,9,11], lets:[0,1,2,3,4,5,6], k:3},
  {id:"mixo", name:"Mixolydian (Khamaj)", ints:[0,2,4,5,7,9,10], lets:[0,1,2,3,4,5,6], k:4},
  {id:"locrian", name:"Locrian", ints:[0,1,3,5,6,8,10], lets:[0,1,2,3,4,5,6], k:6},
  {id:"bhairav", name:"Bhairav (double harmonic major)", ints:[0,1,4,5,7,8,11], lets:[0,1,2,3,4,5,6], k:0},
  {id:"malkauns", name:"Malkauns (1 ♭3 4 ♭6 ♭7)", ints:[0,3,5,8,10], lets:[0,2,3,5,6], k:5},
  {id:"durga", name:"Durga (1 2 4 5 6)", ints:[0,2,5,7,9], lets:[0,1,3,4,5], k:0},
];
const DEG = {0:"1",1:"♭2",2:"2",3:"♭3",4:"3",5:"4",6:"♭5",7:"5",8:"♭6",9:"6",10:"♭7",11:"7"};
const SAR = {0:"Sa",1:"re",2:"Re",3:"ga",4:"Ga",5:"Ma",6:"Ma♯",7:"Pa",8:"dha",9:"Dha",10:"ni",11:"Ni"};
// parent major spellings
const PARENT = {0:["C",0],7:["G",0],2:["D",0],9:["A",0],4:["E",0],11:["B",0],6:["G",-1],1:["D",-1],8:["A",-1],3:["E",-1],10:["B",-1],5:["F",0]};
const mod = (a,n)=>((a%n)+n)%n;
const isNat = pc => [0,2,4,5,7,9,11].includes(pc);
function accStr(a){ return a===0?"":a===1?"♯":a===-1?"♭":a===2?"𝄪":"𝄫"; }
function spellMajor(pc){
  const [L,a] = PARENT[pc]; const li = LETTERS.indexOf(L);
  return MAJ.map((iv,i)=>{ const letter=(li+i)%7; const tpc=mod(pc+iv,12); let acc=mod(tpc-NATPC[letter]+6,12)-6; return {letter, acc, pc:tpc}; });
}
function scaleInfo(root, sid){
  const sc = SCALES.find(s=>s.id===sid);
  const parent = mod(root - MAJ[sc.k], 12);
  const pmaj = spellMajor(parent);
  const rootLetter = pmaj[sc.k].letter;
  const notes = sc.ints.map((iv,i)=>{ const letter=(rootLetter+sc.lets[i])%7; const pc=mod(root+iv,12); const acc=mod(pc-NATPC[letter]+6,12)-6; return {letter,acc,pc,iv}; });
  const flats = pmaj.some(n=>n.acc<0);
  const sigCount = pmaj.filter(n=>n.acc!==0).length;
  const keysig = {}; pmaj.forEach(n=>keysig[n.letter]=n.acc);
  return {sc, root, parent, pmaj, notes, flats, sigCount, keysig};
}
const nname = n => LETTERS[n.letter]+accStr(n.acc);
function positions(parent){
  const r6 = mod(parent-4,12);
  const shapes=[["E",-1,2],["D",1,5],["C",4,7],["A",6,9],["G",8,12]];
  return shapes.map(([sh,a,b])=>{ let s=mod(r6+a,12); const len=b-a; if(s+len>FRETS) s-=12; if(s<0) s+=12; return {shape:sh, a:s, b:s+len}; }).sort((x,y)=>x.a-y.a);
}

/* ---------- audio (plucked string) ---------- */
let actx=null; const bufCache={};
/* Audio context with recovery. iPhone Safari can put it in "interrupted" (calls, notifications, Siri,
   other apps, screen lock, headphone changes) or "suspended" state; a closed or broken one is rebuilt. */
let audioWanted=false;
function newCtx(){
  try{ if(navigator.audioSession && !(window.Mic && Mic.on)) navigator.audioSession.type="playback"; }catch(e){}   // iOS 17+: play like a music app, unaffected by the ringer switch
  try{ actx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ actx=null; return; }
  if(typeof met!=="undefined"){ met.out=null; }
  actx.onstatechange=()=>{ audioBanner(); };
  // re-anchor anything already playing to the new clock so it continues immediately
  const t=actx.currentTime+0.1;
  try{ if(typeof met!=="undefined" && met.on){ met.next=t; met.q=[]; met.t0=t-(met.bar*0); } }catch(e){}
  try{ if(ex.looping){ ex.loopT=t; } }catch(e){}
  try{ if(typeof bt!=="undefined" && bt.on) bt.next=t; }catch(e){}
  try{ if(typeof pb!=="undefined" && pb.on) pb.next=t; }catch(e){}
  try{ if(typeof mt!=="undefined" && mt.on) mt.next=t; }catch(e){}
}
function ctx(){
  if(!actx || actx.state==="closed") newCtx();
  if(actx && actx.state!=="running" && !window.APP_MUTED){ try{ const pr=actx.resume(); if(pr && pr.catch) pr.catch(()=>{}); }catch(e){} }
  audioWanted=true; setTimeout(audioBanner, 400);
  return actx;
}
function audioBusy(){ try{ return (typeof met!=="undefined" && met.on) || ex.looping || (typeof bt!=="undefined" && bt.on) || (typeof pb!=="undefined" && pb.on) || (typeof so!=="undefined" && so.on) || (typeof mt!=="undefined" && mt.on) || (typeof droneState!=="undefined" && droneState.on); }catch(e){ return false; } }
function audioBanner(){
  try{ if(window.onSoundState) window.onSoundState(); }catch(e){}
  const b=document.getElementById("audioBanner"); if(!b) return;
  const bad = window.APP_MUTED || (actx && audioWanted && actx.state!=="running" && actx.state!=="closed");
  b.hidden = !bad || (window.App && App.cur==="today");
}
window.soundState=()=>({ready:!!actx, running:!!actx && actx.state==="running" && !window.APP_MUTED, muted:!!window.APP_MUTED});
window.soundMute=(m)=>{ window.APP_MUTED=!!m; try{ if(m){ if(actx && actx.state==="running") actx.suspend().then(audioBanner,audioBanner); } else { ctx(); wakeAudio(); } }catch(e){} setTimeout(audioBanner,250); };
function wakeAudio(){
  if(!actx || window.APP_MUTED) return;
  if(actx.state==="closed"){ newCtx(); }
  if(actx.state!=="running"){
    try{ const pr=actx.resume(); if(pr && pr.then) pr.then(audioBanner).catch(()=>{}); }catch(e){}
    // a near-silent blip from inside the tap helps iOS re-open the audio route
    try{ const o=actx.createOscillator(), g=actx.createGain(); g.gain.value=0.0001; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime+0.02); }catch(e){}
  }
}
["pointerdown","touchend","keydown"].forEach(ev=>document.addEventListener(ev, wakeAudio, {capture:true, passive:true}));
document.addEventListener("click", e=>{ if(e.target && e.target.id==="audioBanner"){ window.soundMute(false); } });
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible" && actx){ wakeAudio(); setTimeout(audioBanner,500); } });
window.addEventListener("pageshow",()=>{ if(actx){ wakeAudio(); setTimeout(audioBanner,500); } });
function pluckBuf(midi){
  if(bufCache[midi]) return bufCache[midi];
  const c=ctx(); const sr=c.sampleRate; const f=440*Math.pow(2,(midi-69)/12);
  const len=Math.floor(sr*1.8); const b=c.createBuffer(1,len,sr); const d=b.getChannelData(0);
  const N=Math.max(2,Math.round(sr/f)); const ring=new Float32Array(N);
  for(let i=0;i<N;i++) ring[i]=(Math.random()*2-1)*0.6;
  let p=0; const decay = 0.996 - Math.min(0.006,(midi-40)*0.00008);
  for(let i=0;i<len;i++){ const nx=(p+1)%N; const v=ring[p]; d[i]=v; ring[p]=decay*0.5*(v+ring[nx]); p=nx; }
  bufCache[midi]=b; return b;
}
const live=[];
function trimLive(){ if(live.length>320) live.splice(0, live.length-240); }   // finished notes are dropped so long sessions stay light
function stopAll(){ live.splice(0).forEach(n=>{ try{ n.stop(); }catch(e){} }); }
function click(when, accent){
  const c=ctx(); if(!c) return;
  const o=c.createOscillator(), g=c.createGain(); o.frequency.value = accent? 1760 : 1180;
  g.gain.setValueAtTime(0.0001, c.currentTime+when); g.gain.exponentialRampToValueAtTime(accent?0.35:0.22, c.currentTime+when+0.002); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime+when+0.05);
  o.connect(g); g.connect(c.destination); o.start(c.currentTime+when); o.stop(c.currentTime+when+0.06); live.push(o);
}
function play(midi, when=0, vol=0.55){
  const c=ctx(); if(!c) return;
  const src=c.createBufferSource(); src.buffer=pluckBuf(midi); live.push(src);
  const g=c.createGain(); g.gain.value=vol; const lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=3200;
  src.connect(lp); lp.connect(g); g.connect(c.destination); src.start(c.currentTime+when); trimLive();
}

/* ---------- fretboard ---------- */
const NUT=56, W=990;
const fx = n => NUT + W*(1-Math.pow(2,-n/12))/(1-Math.pow(2,-FRETS/12));
const nx = f => f===0 ? NUT-24 : (fx(f-1)+fx(f))/2;
const sy = s => 22 + (s-1)*31;
function el(tag, attrs={}, parent){ const e=document.createElementNS(SVGNS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.appendChild(e); return e; }
function buildBoard(svg, onClick){
  svg.innerHTML="";
  el("rect",{x:NUT,y:6,width:fx(FRETS)-NUT,height:sy(6)-sy(1)+32,rx:4,fill:"var(--board)"},svg);
  [3,5,7,9,15,17].forEach(f=>el("circle",{cx:nx(f),cy:(sy(3)+sy(4))/2,r:6,fill:"var(--inlay)",opacity:.55},svg));
  [sy(2)+15.5, sy(4)+15.5].forEach(y=>el("circle",{cx:nx(12),cy:y,r:6,fill:"var(--inlay)",opacity:.55},svg));
  for(let f=1;f<=FRETS;f++) el("line",{x1:fx(f),x2:fx(f),y1:6,y2:sy(6)+16,stroke:"var(--fret)","stroke-width":2.2},svg);
  el("rect",{x:NUT-5,y:4,width:7,height:sy(6)-sy(1)+36,rx:2,fill:"var(--fret)"},svg);
  for(let s=1;s<=6;s++){
    el("line",{x1:NUT-40,x2:fx(FRETS),y1:sy(s),y2:sy(s),stroke:"var(--string)","stroke-width":0.8+(s-1)*0.42,opacity:.9},svg);
    const t=el("text",{x:8,y:sy(s)+4,"font-size":12,fill:"var(--muted)","font-family":"var(--mono)"},svg); t.textContent=["","e","B","G","D","A","E"][s];
  }
  for(let f=1;f<=FRETS;f++){ const t=el("text",{x:nx(f),y:sy(6)+38,"text-anchor":"middle","font-size":12,fill:"var(--muted)","font-family":"var(--mono)"},svg); t.textContent=f; }
  const marks=el("g",{},svg); svg._marks=marks;
  const hits=el("g",{},svg);
  for(let s=1;s<=6;s++) for(let f=0;f<=FRETS;f++){
    const x0 = f===0 ? NUT-46 : fx(f-1), x1 = f===0 ? NUT-4 : fx(f);
    const r=el("rect",{x:x0,y:sy(s)-15.5,width:x1-x0,height:31,fill:"transparent",class:"cell",tabindex:-1,style:"cursor:pointer"},hits);
    r.addEventListener("pointerdown",ev=>{ ev.preventDefault(); onClick(s,f); });
  }
}
function drawMarks(svg, marks){
  const g=svg._marks; g.innerHTML="";
  marks.forEach(m0=>{
    const m=m0; const gg = m.dim ? el("g",{opacity:0.22},g) : g;
    const fill = m.fill || {root:"var(--root)",note:"var(--note)",other:"var(--other)",hl:"var(--hl)",good:"var(--good)",bad:"var(--bad)",ghost:"transparent"}[m.cls]||"var(--note)";
    if(m.pc!==undefined && m.pc!==null && m.cls!=="ghost"){ const r0=(m.small?9:13)+1.6; el("circle",{cx:nx(m.f),cy:sy(m.s),r:r0,fill:"none",stroke:`var(--pc${m.pc})`,"stroke-width":3.2,"stroke-dasharray": isNat(m.pc)?"none":"4 2.6",style:"pointer-events:none"},gg); }
    const c=el("circle",{cx:nx(m.f),cy:sy(m.s),r:m.small?9:13,fill, stroke: m.ring? "var(--ink)":"none","stroke-width":m.ring?2.5:0, "stroke-dasharray": m.cls==="ghost"?"3 3":"none"},gg);
    if(m.cls==="ghost"){ c.setAttribute("stroke","var(--string)"); c.setAttribute("stroke-width",2); }
    if(m.label){ const t=el("text",{x:nx(m.f),y:sy(m.s)+4,"text-anchor":"middle","font-size":m.label.length>3?9:11.5,"font-weight":700,fill: m.cls==="root"?"var(--root-ink)":"#fff","font-family":"var(--body)",style:"pointer-events:none"},gg); t.textContent=m.label; }
    if(m.badge!==undefined && m.badge!==null){
      const bx=nx(m.f)+12, by=sy(m.s)-11;
      el("circle",{cx:bx,cy:by,r:8,fill:"var(--surface)",stroke:"var(--ink)","stroke-width":1.2,style:"pointer-events:none"},gg);
      const bt=el("text",{x:bx,y:by+3.5,"text-anchor":"middle","font-size":String(m.badge).length>1?8.5:10,"font-weight":700,fill:"var(--ink)","font-family":"var(--mono)",style:"pointer-events:none"},gg); bt.textContent=m.badge;
    }
    if(m.changed){ el("circle",{cx:nx(m.f),cy:sy(m.s),r:20,fill:"none",stroke:"var(--hl)","stroke-width":3,style:"pointer-events:none"},gg); }
    if(m.stretch){ el("circle",{cx:nx(m.f),cy:sy(m.s),r:m.pc!==undefined&&m.pc!==null?19:15.5,fill:"none",stroke:"var(--muted)","stroke-width":1.4,"stroke-dasharray":"3 2.5",style:"pointer-events:none"},gg); }
  });
}

/* ---------- staff ---------- */
const GAP=10, STOP=34, SBOT=STOP+40;
const dia = (letter, oct) => letter + 7*oct;
const DIA_E4 = dia(2,4);
const ny = d => SBOT - (d-DIA_E4)*GAP/2;
const SC = GAP/250;
function glyph(svg, name, x, y){ el("path",{d:GLYPH[name],transform:`translate(${x} ${y}) scale(${SC} ${-SC})`,fill:"currentColor"},svg); }
function staffSVG(notes, info, opts={}){
  const sigW = info ? info.sigCount*9 : 0;
  const step = opts.step||42;
  const width = 52 + sigW + 18 + Math.max(1,notes.length)*step + 10;
  const svg=el("svg",{viewBox:`0 0 ${width} 120`,width,height:120,role:"img","aria-label":opts.label||"Staff notation"});
  for(let i=0;i<5;i++) el("line",{x1:2,x2:width-2,y1:STOP+i*GAP,y2:STOP+i*GAP,stroke:"currentColor","stroke-width":1},svg);
  glyph(svg,"gclef8",8,STOP+30);
  let x=48;
  if(info && info.sigCount){
    const sh=[[3,5],[0,5],[4,5],[1,5],[5,4],[2,5],[6,4]], fl=[[6,4],[2,5],[5,4],[1,5],[4,4],[0,5],[3,4]];
    const arr=info.flats?fl:sh;
    for(let i=0;i<info.sigCount;i++){ const [l,o]=arr[i]; glyph(svg, info.flats?"flat":"sharp", x, ny(dia(l,o))); x+=9; }
  }
  x+=16;
  notes.forEach((n,i)=>{
    const d=dia(n.letter,n.oct), y=ny(d), p=d-DIA_E4;
    for(let q=-2;q>=p;q-=2) el("line",{x1:x-5,x2:x+16,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},svg);
    for(let q=10;q<=p;q+=2) el("line",{x1:x-5,x2:x+16,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},svg);
    if(n.showAcc!==undefined && n.showAcc!==null) glyph(svg, n.showAcc===1?"sharp":n.showAcc===-1?"flat":"natural", x-12, y);
    const g=el("g",{style: n.color?`color:${n.color}`:""},svg); glyph(g,"whole",x,y);
    if(n.label){ const t=el("text",{x:x+5,y:112,"text-anchor":"middle","font-size":11,fill:"var(--muted)","font-family":"var(--body)","font-weight":600},svg); t.textContent=n.label; }
    x+=step;
  });
  return svg;
}

const RH = { w:{beats:4, step:50}, h:{beats:2, step:46}, q:{beats:1, step:40}, e:{beats:0.5, step:33} };
function staffRun(notes, info, opts={}){
  const rh = RH[opts.rhythm||"w"], perBar = opts.free ? Math.max(1,notes.length) : Math.round(4/rh.beats);
  const stemmed = (opts.rhythm||"w")!=="w";
  const sigW = info.sigCount*9, guideW = opts.guide? 46 : 0;
  // layout pass: x positions, bar lines, rests
  let x = 48 + sigW + (stemmed||opts.timesig? 30:0) + 22;
  const xs=[], bars=[];
  notes.forEach((n,i)=>{ if(i>0 && i%perBar===0){ bars.push(x-rh.step/2+6); x+=10; } xs.push(x); x+=rh.step; });
  const restN = notes.length%perBar ? perBar-notes.length%perBar : 0; const rx=[];
  for(let k=0;k<restN;k++){ rx.push(x); x+=rh.step; }
  const endX = x - rh.step/2 + 14;
  const width = endX + 8 + guideW;
  // vertical extents
  const P=notes.map(n=>dia(n.letter,n.oct)-DIA_E4), Y=P.map(p=>ny(DIA_E4+p));
  const up=P.map(p=>p<4);
  // beams: pair eighths within a beat
  const beamOf = new Array(notes.length).fill(null);
  if(opts.rhythm==="e") for(let i=0;i<notes.length;i++){ const pos=i%perBar; if(pos%2===0 && i+1<notes.length && Math.floor((i+1)/perBar)===Math.floor(i/perBar)){ const u=(P[i]+P[i+1])/2<4; beamOf[i]={a:i,b:i+1,up:u}; beamOf[i+1]=beamOf[i]; } }
  const dirUp=i=> beamOf[i]? beamOf[i].up : up[i];
  const tipY=i=>{ const bm=beamOf[i]; if(bm){ return bm.up? Math.min(Y[bm.a],Y[bm.b])-34 : Math.max(Y[bm.a],Y[bm.b])+34; } return dirUp(i)? Y[i]-34 : Y[i]+34; };
  let minY = STOP-4, maxY = STOP+44;
  notes.forEach((n,i)=>{ minY=Math.min(minY, Y[i]-8, stemmed? tipY(i)-4 : 1e9); maxY=Math.max(maxY, Y[i]+8, stemmed? tipY(i)+4 : -1e9); });
  const countY = minY - 10;
  const topNeed = opts.counts ? countY-10 : minY-6;
  const dy = Math.max(0, -topNeed + 2);
  const capY1 = Math.max(118, maxY+18), capY2 = capY1+22;
  const H = dy + (opts.where? capY2+10 : capY1+10);
  const svg=el("svg",{viewBox:`0 0 ${width} ${H}`,width,height:H,role:"img","aria-label":opts.label||"Staff notation"});
  const root=el("g",{transform:`translate(0 ${dy})`},svg);
  for(let i=0;i<5;i++) el("line",{x1:2,x2:endX,y1:STOP+i*GAP,y2:STOP+i*GAP,stroke:"currentColor","stroke-width":1},root);
  el("line",{x1:endX-4,x2:endX-4,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},root);
  el("rect",{x:endX-1.5,y:STOP,width:3.5,height:40,fill:"currentColor"},root);
  bars.forEach(bx=>el("line",{x1:bx,x2:bx,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},root));
  glyph(root,"gclef8",8,STOP+30);
  let kx=48;
  if(info.sigCount){
    const sh=[[3,5],[0,5],[4,5],[1,5],[5,4],[2,5],[6,4]], fl=[[6,4],[2,5],[5,4],[1,5],[4,4],[0,5],[3,4]];
    const arr=info.flats?fl:sh;
    for(let i=0;i<info.sigCount;i++){ const [l,o]=arr[i]; glyph(root, info.flats?"flat":"sharp", kx, ny(dia(l,o))); kx+=9; }
  }
  if(stemmed||opts.timesig){ glyph(root,"ts4",kx+4,STOP+10); glyph(root,"ts4",kx+4,STOP+30); }
  const cap=(y,t)=>{ const c=el("text",{x:4,y,"font-size":9.5,fill:"var(--muted)","font-family":"var(--body)","font-weight":700},root); c.textContent=t; };
  if(opts.capLabel) cap(capY1, opts.capLabel);
  if(opts.where) cap(capY2, "str·fret");
  // accidentals reset at each bar line
  let acc={};
  const cnt = {w:["1"], h:["1","3"], q:["1","2","3","4"], e:["1","&","2","&","3","&","4","&"]}[opts.rhythm||"w"];
  notes.forEach((n,i)=>{
    if(i%perBar===0) acc={};
    const k=n.letter+":"+n.oct; const prev = k in acc ? acc[k] : (info.keysig[n.letter]||0);
    const shown = n.acc===undefined ? n.showAcc : (prev!==n.acc ? n.acc : null); if(n.acc!==undefined) acc[k]=n.acc;
    n._shown = shown;
    const x=xs[i], y=Y[i], p=P[i];
    const g=el("g",{class:"sn",tabindex:0,role:"button","aria-label":n.aria||""},root);
    if(n.hl) el("rect",{x:x-13,y:Math.min(countY-12, STOP-6),width:rh.step-4<36?36:Math.min(40,rh.step-4),height:(opts.where?capY2:capY1)+8-Math.min(countY-12,STOP-6),rx:8,fill:"var(--hl)","fill-opacity":0.16},g);
    el("rect",{x:x-12,y:-dy,width:Math.max(30,rh.step-6),height:H,fill:"transparent"},g);
    for(let q=-2;q>=p;q-=2) el("line",{x1:x-5,x2:x+16,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g);
    for(let q=10;q<=p;q+=2) el("line",{x1:x-5,x2:x+16,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g);
    if(shown!==null && shown!==undefined) glyph(g, shown===1?"sharp":shown===-1?"flat":"natural", x-12, y);
    const col = n.hl?"var(--hl)": n.color||null;
    const hg=el("g",{class:"hd",style: col?`color:${col}`:""},g);
    const rhy=opts.rhythm||"w";
    glyph(hg, rhy==="w"?"whole": rhy==="h"?"half":"head", x, y);
    if(stemmed){
      const u=dirUp(i), sx = u? x+11.3 : x+0.6, ty=tipY(i);
      el("line",{x1:sx,x2:sx,y1:y+(u?-2:2),y2:ty,stroke:"currentColor","stroke-width":1.2},hg);
      if(rhy==="e" && !beamOf[i]) glyph(hg, u?"flagUp":"flagDown", sx-0.6, ty);
      if(beamOf[i] && beamOf[i].a===i){ const j=beamOf[i].b, sx2 = beamOf[i].up? xs[j]+11.3 : xs[j]+0.6; el("rect",{x:sx-0.6,y: beamOf[i].up? ty : ty-5,width:sx2-sx+1.2,height:5,fill:"currentColor"},hg); }
    }
    if(opts.counts){ const ct=el("text",{x:x+5.5,y:countY,"text-anchor":"middle","font-size":10.5,"font-weight":700,fill:cnt[i%perBar]==="&"?"var(--muted)":"var(--accent)","font-family":"var(--mono)"},g); ct.textContent=cnt[i%perBar]; }
    if(n.label!==undefined){ const t=el("text",{x:x+5,y:capY1,"text-anchor":"middle","font-size":11,fill:n.hl?"var(--hl)":n.color||"var(--ink)","font-family":"var(--body)","font-weight":700},g); t.textContent=n.label; }
    if(opts.where && n.sub){ const t2=el("text",{x:x+5,y:capY2,"text-anchor":"middle","font-size":10.5,fill:"var(--muted)","font-family":"var(--mono)"},g); t2.textContent=n.sub; }
    if(n.onClick){ g.addEventListener("click",n.onClick); g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); n.onClick(); }}); }
  });
  const rg={w:"rw",h:"rh",q:"rq",e:"re"}[opts.rhythm||"w"], ry={w:STOP+10,h:STOP+20,q:STOP+20,e:STOP+20}[opts.rhythm||"w"];
  rx.forEach((x,k)=>{ glyph(root, rg, x, ry); if(opts.counts){ const ct=el("text",{x:x+5,y:countY,"text-anchor":"middle","font-size":10.5,"font-weight":700,fill:"var(--muted)","font-family":"var(--mono)"},root); ct.textContent=cnt[(notes.length+k)%perBar]; } });
  if(opts.guide){
    const gx=endX+10;
    const ln=["E","G","B","D","F"], sp=["F","A","C","E"];
    ln.forEach((L,i)=>{ const t=el("text",{x:gx,y:STOP+40-i*GAP+3.5,"font-size":10,"font-weight":700,fill:"var(--accent)","font-family":"var(--mono)"},root); t.textContent=L; });
    sp.forEach((L,i)=>{ const t=el("text",{x:gx+16,y:STOP+35-i*GAP+3.5,"font-size":10,"font-weight":700,fill:"var(--note)","font-family":"var(--mono)"},root); t.textContent=L; });
    const t3=el("text",{x:gx+16,y:STOP+45+3.5,"font-size":10,"font-weight":700,fill:"var(--note)","font-family":"var(--mono)"},root); t3.textContent="D";
    const t4=el("text",{x:gx,y:STOP+50+3.5,"font-size":10,"font-weight":700,fill:"var(--muted)","font-family":"var(--mono)"},root); t4.textContent="C";
    const l1=el("text",{x:gx,y:STOP-10,"font-size":8.5,fill:"var(--accent)","font-family":"var(--body)","font-weight":700},root); l1.textContent="lines";
    const l2=el("text",{x:gx+2,y:STOP+66,"font-size":8.5,fill:"var(--note)","font-family":"var(--body)","font-weight":700},root); l2.textContent="spaces";
  }
  return svg;
}
function lowestPlace(m){ let best=null; for(let s=6;s>=1;s--){ const f=m-OPEN[s]; if(f>=0 && f<=FRETS && (!best || f<best.f)) best={s,f}; } return best; }
function staffRunData(info){
  if(ex.pos!=="all"){
    const path=buildPath(currentSeq(info), info); const up=[];
    for(let i=0;i<path.length;i++){ up.push(path[i]); if(path[i+1] && path[i+1].midi<=path[i].midi) break; }
    return {run:up, path};
  }
  const r=48+info.notes[0].pc;
  const run=info.notes.map((n,i)=>({midi:r+n.iv, idx:i})).concat([{midi:r+12, idx:0}]).map(x=>({...x, ...lowestPlace(x.midi)}));
  return {run, path:null};
}

/* ---------- explorer ---------- */
const THAAT_OF = {major:"Bilawal thaat", minor:"Asavari thaat", dorian:"Kafi thaat", phryg:"Bhairavi thaat", lydian:"Kalyan thaat (raag Yaman)", mixo:"Khamaj thaat", majpent:"Raag Bhupali (pentatonic)", bhairav:"Bhairav thaat", malkauns:"Raag Malkauns", durga:"Raag Durga", minpent:"Close to raag Dhani"};
const INDIAN_SCALE = ["Safed 1","Kali 1","Safed 2","Kali 2","Safed 3","Safed 4","Kali 3","Safed 5","Kali 4","Safed 6","Kali 5","Safed 7"];
const KEYNAMES = ["C","C♯/D♭","D","E♭","E","F","F♯/G♭","G","A♭","A","B♭","B"];
const ex = { root: store.get("root",0), scale: store.get("scale","major"), pos: store.get("pos","all"), labels: store.get("labels","name"), others:false, overlay: store.get("overlay","none"), order: store.get("order2","two"), step:-1, rhythm: store.get("rhythm","q"), tempo: store.get("tempo",80), hlMidi:null, rings: store.get("rings", true), chord:null, changed:null, repTurn: store.get("repTurn", true) };
const boardEx=document.getElementById("boardEx");
buildBoard(boardEx,(s,f)=>{ play(OPEN[s]+f); flash(boardEx,s,f); });
let flashT=null;
function flash(svg,s,f){ const g=svg._marks; const c=el("circle",{cx:nx(f),cy:sy(s),r:16,fill:"none",stroke:"var(--hl)","stroke-width":3},g); setTimeout(()=>c.remove(),350); }

function chipGroup(id, items, current, onPick){
  const box=document.getElementById(id); box.innerHTML="";
  items.forEach(([val,label])=>{ const b=document.createElement("button"); b.className="chip"; b.type="button"; b.textContent=label; b.setAttribute("aria-pressed", String(val===current)); b.onclick=()=>onPick(val); box.appendChild(b); });
}
const scaleSel=document.getElementById("scaleSel");
SCALES.forEach(s=>{ const o=document.createElement("option"); o.value=s.id; o.textContent=s.name; scaleSel.appendChild(o); });
scaleSel.onchange=()=>{ ex.scale=scaleSel.value; ex.step=-1; ex.chord=null; ex.changed=null; store.set("scale",ex.scale); renderEx(); };
document.getElementById("showOthers").onchange=e=>{ ex.others=e.target.checked; renderEx(); };
document.getElementById("pcRings").checked = ex.rings;
document.getElementById("pcRings").onchange=e=>{ ex.rings=e.target.checked; store.set("rings",ex.rings); renderEx(); };
function renderPcLegend(info){
  const box=document.getElementById("pcSwatches"); box.innerHTML=""; box.hidden=!ex.rings;
  const spelled={}; info.notes.forEach(n=>spelled[n.pc]=nname(n));
  const start=info.notes[0].pc;
  for(let k=0;k<12;k++){ const pc=(start+k)%12; const sp=document.createElement("span"); sp.className="sw"+(isNat(pc)?"":" acc");
    const b=document.createElement("b"); b.style.borderColor=`var(--pc${pc})`; const t=document.createElement("span");
    t.textContent = spelled[pc] || (isNat(pc)? SHARP[pc] : (info.flats?FLAT:SHARP)[pc]); sp.append(b,t); box.appendChild(sp); }
}
try{ document.getElementById("staffGuide").checked = store.get("guide", true); document.getElementById("staffWhere").checked = store.get("where", true); }catch(e){}
document.getElementById("staffGuide").onchange=e=>{ store.set("guide", e.target.checked); renderEx(); };
try{ document.getElementById("staffCounts").checked = store.get("counts", true); document.getElementById("clickOn").checked = store.get("click", true); }catch(e){}
document.getElementById("staffCounts").onchange=e=>{ store.set("counts", e.target.checked); renderEx(); };
document.getElementById("clickOn").onchange=e=>{ store.set("click", e.target.checked); };
const tempoEl=document.getElementById("tempo"); tempoEl.value=ex.tempo;
tempoEl.oninput=()=>{ ex.tempo=+tempoEl.value; store.set("tempo",ex.tempo); renderEx(); };
document.getElementById("staffWhere").onchange=e=>{ store.set("where", e.target.checked); renderEx(); };

function labelFor(info, i, m){
  const n=info.notes[i];
  return ex.labels==="name"? nname(n) : ex.labels==="deg"? (info.sc.id==="lydian"&&n.iv===6?"♯4":DEG[n.iv]) : ex.labels==="sar"? SAR[n.iv] : nname(n)+(Math.floor(m/12)-1);
}
/* Fingering: walk the scale upward from the lowest scale note on string 6 in the window.
   Stay on the current string while the note is inside the window; otherwise move to the next string.
   A note one fret outside the window is allowed as a stretch only when neither string has it inside. */
function fingerSeq(info, win){
  const pcs=info.notes.map(n=>n.pc);
  const inWin=f=>f>=win.a && f<=win.b && !(f===0 && win.a>0);
  const lo=Math.max(1,win.a-1), hi=win.b+1;
  let start=null;
  for(let f=win.a; f<=win.b; f++){ if(f===0 && win.a>0) continue; if(pcs.includes((OPEN[6]+f)%12)){ start=OPEN[6]+f; break; } }
  if(start===null) return [];
  const seq=[]; let s=6, m=start;
  while(seq.length<40){
    const fc=m-OPEN[s], fn= s>1 ? m-OPEN[s-1] : null;
    let at=null;
    if(fc>=0 && inWin(fc)) at=[s,fc,false];
    else if(s>1 && fn>=0 && inWin(fn)){ s--; at=[s,fn,false]; }
    else if(fc>=lo && fc<=hi) at=[s,fc,true];
    else if(s>1 && fn>=lo && fn<=hi){ s--; at=[s,fn,true]; }
    if(!at) break;
    seq.push({s:at[0], f:at[1], stretch:at[2], midi:m, idx:pcs.indexOf(m%12)});
    let nm=m+1; while(!pcs.includes(nm%12)) nm++; m=nm;
  }
  assignFingers(seq, win);
  seq.forEach((x,i)=>{ if(x.f===0) x.finger=0; x.n=i+1; });
  return seq;
}
/* Finger numbers: one finger per fret. A string whose notes fit in 4 frets moves the hand frame
   once to cover them; a string spanning more shifts the hand as it goes (index finger leads the shift).
   The frame carries over to the next string. */
function assignFingers(seq, win){
  let base = win.a===0 ? 1 : win.a;
  for(let st=6; st>=1; st--){
    const on=seq.filter(x=>x.s===st && x.f>0); if(!on.length) continue;
    const mx=Math.max(...on.map(x=>x.f)), mn=Math.min(...on.map(x=>x.f));
    if(mx-mn<=3){
      if(mx-base>=4) base=mx-3;
      if(mn<base) base=mn;
      on.forEach(x=>{ x.finger=x.f-base+1; });
    } else {
      on.forEach(x=>{
        if(x.f<base){ base=x.f; x.shift=true; }
        else if(x.f>base+3){ base=x.f; x.shift=true; }
        x.finger=x.f-base+1;
      });
    }
  }
  seq.forEach(x=>{ if(x.f===0) x.finger=0; });
}
/* Two octaves from the lowest root the hand can reach in this box (one fret of stretch allowed).
   Uses the box rules first, then shifts along the string when the box runs out. */
function twoOctSeq(info, win){
  const pcs=info.notes.map(n=>n.pc);
  const inWin=f=>f>=win.a && f<=win.b && !(f===0 && win.a>0);
  const lo=Math.max(win.a===0?0:1, win.a-1), hi=win.b+1;
  let R=null, s=null;
  for(let widen=0; widen<=3 && R===null; widen++){
    for(const st of [6,5]) for(let f=Math.max(0,lo-widen); f<=hi+widen; f++){ if(f===0 && win.a>0) continue; const m=OPEN[st]+f; if(m%12===info.notes[0].pc && (R===null || m<R)){ R=m; s=st; } }
  }
  if(R===null) return [];
  const MAXP = OPEN[1]+FRETS;
  if(R+24>MAXP && R-12>=OPEN[6]){ R-=12; const d=st=>{ const f=R-OPEN[st]; return f<0? 99 : Math.abs(f-win.a); }; s = d(6)<=d(5) ? 6 : 5; }
  const top=Math.min(R+24, MAXP), seq=[]; let m=R, guard=0;
  while(m<=top && guard++<60){
    const fc=m-OPEN[s], fn= s>1 ? m-OPEN[s-1] : null;
    let at=null;
    if(fc>=0 && inWin(fc)) at=[s,fc,false,false];
    else if(s>1 && fn>=0 && inWin(fn)){ s--; at=[s,fn,false,false]; }
    else if(fc>=lo && fc<=hi) at=[s,fc,true,false];
    else if(s>1 && fn>=lo && fn<=hi){ s--; at=[s,fn,true,false]; }
    else if(fc>=1 && fc<=FRETS && (s===1 || fc<=hi+4 || fc<lo)) at=[s,fc,false,true];
    else if(s>1 && fn>=1 && fn<=FRETS){ s--; at=[s,fn,false,true]; }
    if(!at) break;
    seq.push({s:at[0], f:at[1], stretch:at[2], out:at[3], midi:m, idx:pcs.indexOf(m%12)});
    let nm=m+1; while(!pcs.includes(nm%12)) nm++; m=nm;
  }
  assignFingers(seq, win);
  seq.forEach((x,i)=>{ x.n=i+1; });
  return seq;
}
function currentSeq(info){
  if(ex.pos==="all") return [];
  return fingerSeq(info, positions(info.parent)[ex.pos]);
}
/* Play path through the box. seq is the box ascending (lowest to highest note).
   root: lowest root up to highest root, then back down to the lowest root.
   box:  lowest root up to the top of the box, down to the bottom, back up to the root.
   low:  lowest note to highest note and back (the old order). */
/* Up then back down. With ex.repTurn the turning note is played again (… Ni Sa' | Sa' Ni …). */
function turnAround(a){ return ex.repTurn ? a.concat(a.slice().reverse()) : a.concat(a.slice(0,-1).reverse()); }
function buildPath(seq, info){
  if(ex.order==="two" && info){ const t=twoOctSeq(info, positions(info.parent)[ex.pos]); if(t.length) return turnAround(t); }
  const roots=seq.map((x,i)=>x.idx===0?i:-1).filter(i=>i>=0);
  if(!roots.length || ex.order==="low") return turnAround(seq);
  const r0=roots[0], r1=roots[roots.length-1];
  if(ex.order==="box"){
    const up=seq.slice(r0), down= ex.repTurn ? seq.slice().reverse() : seq.slice(0,-1).reverse(), back= ex.repTurn ? seq.slice(0,r0+1) : seq.slice(1,r0+1);
    return up.concat(down, back);
  }
  return turnAround(seq.slice(r0, r1+1));
}
function exMarks(info, hlMidi){
  const pcs=info.notes.map(n=>n.pc); const out=[];
  const win = ex.pos==="all" ? null : positions(info.parent)[ex.pos];
  for(let s=1;s<=6;s++) for(let f=0;f<=FRETS;f++){
    if(win && (f<win.a || f>win.b || (f===0 && win.a>0))) continue;
    const m=OPEN[s]+f, pc=m%12, i=pcs.indexOf(pc);
    if(i<0 && !ex.others) continue;
    let label, cls;
    if(i>=0){
      const n=info.notes[i]; cls = i===0?"root":"note";
      label = ex.labels==="name"? nname(n) : ex.labels==="deg"? (info.sc.id==="lydian"&&n.iv===6?"♯4":DEG[n.iv]) : ex.labels==="sar"? SAR[n.iv] : nname(n)+(Math.floor(m/12)-1);
    } else { cls="other"; label=(info.flats?FLAT:SHARP)[pc]; }
    out.push({s,f,label,cls, small: cls==="other", midi:m, pc: ex.rings? pc : null, ring: hlMidi && hlMidi.s===s && hlMidi.f===f});
  }
  return out;
}
function renderEx(hl){
  const info=scaleInfo(ex.root, ex.scale);
  chipGroup("keyChips", KEYNAMES.map((k,i)=>[i,k]), ex.root, v=>{ ex.root=v; ex.step=-1; ex.chord=null; ex.changed=null; store.set("root",v); renderEx(); });
  [...document.getElementById("keyChips").children].forEach((b,i)=>{ b.classList.add("kchip", isNat(i)?"kw":"kb"); b.title=`Sa = ${KEYNAMES[i]} · ${INDIAN_SCALE[i]} scale`; const sm=document.createElement("small"); sm.textContent=INDIAN_SCALE[i]; b.appendChild(sm); });
  const pos=positions(info.parent);
  chipGroup("posChips", [["all","Whole neck"], ...pos.map((p,i)=>[i,`${i+1} · ${p.shape} shape`])], ex.pos, v=>{ ex.pos=v; ex.step=-1; store.set("pos",v); renderEx(); });
  chipGroup("labelChips", [["name","Notes"],["deg","Degrees"],["sar","Sargam"],["oct","Octave"]], ex.labels, v=>{ ex.labels=v; store.set("labels",v); renderEx(); });
  scaleSel.value=ex.scale;
  document.getElementById("posHint").textContent = ex.pos==="all" ? "Choose a position to play one box at a time." : `Frets ${pos[ex.pos].a}–${pos[ex.pos].b}. Built around the ${pos[ex.pos].shape}-shape chord of ${nname(info.pmaj[0])} major.`;
  chipGroup("ovChips", [["none","Off"],["finger","Finger numbers"],["order","Play order"]], ex.overlay, v=>{ ex.overlay=v; ex.step=-1; store.set("overlay",v); if(v!=="none" && ex.pos==="all"){ ex.pos=0; store.set("pos",0); } renderEx(); });
  const fingerOn = ex.overlay!=="none" && ex.pos!=="all";
  ["stepPrev","stepNext","stepReset"].forEach(id=>{ document.getElementById(id).disabled = !fingerOn; });
  document.getElementById("orderCtl").hidden = !fingerOn;
  if(ex.overlay==="none") document.getElementById("stepReadout").textContent = "Choose Finger numbers or Play order to see the fingering of a position on the fretboard.";
  else if(ex.pos==="all") document.getElementById("stepReadout").textContent = "Finger numbers and play order are shown for one position at a time. Choose Position 1 to 5 above.";
  document.getElementById("tabWrap").hidden = !fingerOn;
  document.getElementById("fingLegend").hidden = !fingerOn;
  try{ renderChordsPanel(info); renderBackingPanel(info); renderArpPanel(info); }catch(e){ console.error(e); }

  if(fingerOn){
    chipGroup("orderChips", [["two","Two octaves"],["root","One octave"],["box","Root, whole box"],["low","Lowest to highest"]], ex.order, v=>{ ex.order=v; ex.step=-1; store.set("order2",v); renderEx(); });
    const box=currentSeq(info), path=buildPath(box, info);
    const key=x=>x.s+":"+x.f;
    const firstAt=new Map(); path.forEach((x,i)=>{ if(!firstAt.has(key(x))) firstAt.set(key(x),{i:i+1,x}); });
    const cur = ex.step>=0 ? path[ex.step] : null;
    const seq=path.length? [...firstAt.values()].map(v=>v.x) : box;
    const marks=[];
    box.forEach(x=>{ if(!firstAt.has(key(x))) marks.push({s:x.s, f:x.f, pc: ex.rings? x.midi%12 : null, label:labelFor(info,x.idx,x.midi), cls:x.idx===0?"root":"note", small:true}); });
    firstAt.forEach(({i,x})=>marks.push({s:x.s, f:x.f, pc: ex.rings? x.midi%12 : null, label:labelFor(info,x.idx,x.midi), cls:x.idx===0?"root":"note", badge: ex.overlay==="finger"? x.finger : i, stretch: x.stretch||x.out||x.shift, ring: cur && cur.s===x.s && cur.f===x.f}));
    if(ex.others){ exMarks(info,null).filter(m=>m.cls==="other").forEach(m=>marks.push(m)); }
    drawMarks(boardEx, emphasise(marks, info));
    const ro=document.getElementById("stepReadout");
    if(cur){
      const prev = ex.step>0 ? path[ex.step-1] : null;
      const dir = !prev ? "start" : cur.midi>prev.midi ? "going up" : "going down";
      ro.innerHTML = `Step <b>${ex.step+1}</b> of ${path.length} (${dir}) · string ${cur.s}, fret ${cur.f} · ${cur.finger===0?"open string":"finger "+cur.finger}${cur.out||cur.shift?" (shift hand)":cur.stretch?" (stretch)":""} · <b>${nname(info.notes[cur.idx])}${Math.floor(cur.midi/12)-1}</b> (${SAR[info.notes[cur.idx].iv]})`;
    } else {
      const st=seq.filter(x=>x.stretch).length;
      const r=seq.find(x=>x.idx===0);
      const skipped=box.filter(x=>!firstAt.has(key(x))).length;
      ro.textContent = (r? `Starts on the root, ${nname(info.notes[0])}${Math.floor(r.midi/12)-1} at string ${r.s} fret ${r.f}. ` : "") + `${path.length} steps. Tap Next to step through with sound.` + (skipped? ` Small dots are box notes outside this run.` : "") + (seq.some(x=>x.out||x.shift)? " Dashed rings mark notes where the hand shifts or stretches beyond the box." : "") + "";
    }
    renderTab(info, path, ex.step);
  } else {
    drawMarks(boardEx, emphasise(exMarks(info, hl), info));
  }
  try{ renderPcLegend(info); }catch(e){ console.error(e); }
  // facts
  const rel = info.sc.k===0 ? `Relative minor: ${nname(info.pmaj[5])} minor` : info.sc.k===5 ? `Relative major: ${nname(info.pmaj[0])} major` : `Parent major: ${nname(info.pmaj[0])} major`;
  const facts=[
    ["Notes", info.notes.map(nname).join("  ")],
    ["Formula", info.notes.map(n=> info.sc.id==="lydian"&&n.iv===6?"♯4":DEG[n.iv]).join(" ")],
    ["Sargam", info.notes.map(n=>SAR[n.iv]).join(" ")],
    ["Key signature", info.sigCount===0? "none" : `${info.sigCount}${info.flats?"♭":"♯"} (${info.pmaj.filter(n=>n.acc).map(nname).join(" ")})`],
    ["Related", rel],
    ["Indian scale", `${INDIAN_SCALE[ex.root]}${INDIAN_SCALE[ex.root].startsWith("Safed")? " (Pandhari "+INDIAN_SCALE[ex.root].split(" ")[1]+")" : ""} · Sa = ${nname(info.notes[0])}`],
    ["In Indian terms", THAAT_OF[ex.scale] ? `${THAAT_OF[ex.scale]} with Sa on ${INDIAN_SCALE[ex.root]}` : `No exact thaat; Sa on ${INDIAN_SCALE[ex.root]}`],
  ];
  const dl=document.getElementById("facts"); dl.innerHTML="";
  facts.forEach(([k,v])=>{ const dt=document.createElement("dt"); dt.textContent=k; const dd=document.createElement("dd"); dd.textContent=v; dl.append(dt,dd); });
  // staff
  const {run, path:sPath} = staffRunData(info);
  const curStep = sPath && ex.step>=0 ? sPath[ex.step] : null;
  const capLabel={name:"note",deg:"degree",sar:"sargam",oct:"written"}[ex.labels];
  const staffNotes = run.map((x,i)=>{
    const n=info.notes[x.idx];
    const natural = x.midi + 12 - n.acc, oct = Math.floor(natural/12)-1;
    const hl = (curStep && curStep.midi===x.midi) || ex.hlMidi===x.midi;
    return {letter:n.letter, oct, acc:n.acc, label: ex.labels==="oct" ? nname(n)+oct : labelFor(info,x.idx,x.midi), sub: x.s? `${x.s}·${x.f}` : "",
      color: x.idx===0? "var(--accent)" : null, hl,
      aria:`${nname(n)}${Math.floor(x.midi/12)-1}, written ${nname(n)}${oct}, string ${x.s} fret ${x.f}`,
      onClick: ()=>{ play(x.midi); if(sPath){ const j=sPath.findIndex(q=>q.midi===x.midi); if(j>=0){ ex.step=j; renderEx(); return; } } flash(boardEx,x.s,x.f); }};
  });
  const box=document.getElementById("staffEx"); box.innerHTML="";
  box.appendChild(staffRun(staffNotes, info, {rhythm:ex.rhythm, counts:document.getElementById("staffCounts").checked, guide:document.getElementById("staffGuide").checked, where:document.getElementById("staffWhere").checked, capLabel, label:`${nname(info.notes[0])} ${info.sc.name} on the staff`}));
  const octs = Math.round((run.at(-1).midi-run[0].midi)/12);
  document.getElementById("staffTitle").textContent = `On the staff · ${nname(info.notes[0])} ${info.sc.name.split(" (")[0].toLowerCase()} · ${octs===2?"two octaves":"one octave"}${ex.pos!=="all"? " in position "+(ex.pos+1) : " from the lowest frets"}. Tap a note to hear it.`;
  const sigNames = info.pmaj.filter(n=>n.acc).map(nname);
  const keyLine = info.sigCount===0 ? `This key signature has no sharps or flats, so every note is natural unless marked.` : `Key signature: ${sigNames.join(", ")}. Every ${sigNames.map(n=>n[0]).join(", ")} in any octave is played as ${sigNames.join(", ")} unless a ♮ says otherwise.`;
  chipGroup("rhythmChips", [["w","Whole"],["h","Half"],["q","Quarter"],["e","Eighth"]], ex.rhythm, v=>{ ex.rhythm=v; store.set("rhythm",v); renderEx(); });
  document.getElementById("tempoVal").textContent=ex.tempo;
  const rn={w:"Whole notes: 4 beats each, one per bar.",h:"Half notes: 2 beats each, two per bar.",q:"Quarter notes: 1 beat each, four per bar.",e:"Eighth notes: ½ beat each, eight per bar, beamed in pairs. Count 1 & 2 & 3 & 4 &."}[ex.rhythm];
  document.getElementById("rhythmNote").textContent = `${rn} Each note lasts ${(RH[ex.rhythm].beats*60/ex.tempo).toFixed(2)} s at ${ex.tempo} bpm. Rests (if any) fill the last bar.`;
  const extra = staffNotes.some(n=>n._shown!==null && n._shown!==undefined) ? " Signs next to individual notes are accidentals: notes this scale changes from the key signature." : "";
  document.getElementById("staffKeyNote").textContent = keyLine + extra + " Written one octave above the sound (the 8 under the clef).";
  document.getElementById("learnKey").textContent = "The sharps or flats right after the clef apply to every note with that letter, in every octave, for the whole piece. " + keyLine;
}
let playTimers=[];
function stopPlayback(){ if(typeof sc!=="undefined" && sc.play && sc.play.on){ sc.play.on=false; sc.play.timers.forEach(clearTimeout); sc.play.timers=[]; const k=sc.play.key; sc.play.key=null; if(k) scActionsUI(); } if(typeof nb!=="undefined" && nb.play && nb.play.on){ nb.play.on=false; nb.play.timers.forEach(clearTimeout); nb.play.timers=[]; } if(ex.looping){ ex.looping=false; loopBtnUI(); } if(typeof mtStop==="function" && mt.on) mtStop(); if(typeof pbStop==="function" && pb.on) pbStop(); if(typeof soStop==="function" && so.on) soStop(); if(typeof stopBacking==="function") stopBacking(); if(typeof stopDrone==="function") stopDrone(); if(typeof stopRgrid==="function") stopRgrid(); playTimers.forEach(clearTimeout); playTimers=[]; stopAll(); ex.hlMidi=null; if(ex.pos!=="all") ex.step=-1; renderEx(); }
function playRun(){
  stopPlayback();
  const info=scaleInfo(ex.root, ex.scale);
  let seq;
  if(ex.pos!=="all") seq=buildPath(currentSeq(info), info).map((x,i)=>({midi:x.midi, step:i, s:x.s, f:x.f}));
  else { const {run}=staffRunData(info); seq=turnAround(run).map(x=>({midi:x.midi, s:x.s, f:x.f})); }
  if(!seq.length) return;
  ctx();
  const beat=60/ex.tempo, dur=RH[ex.rhythm].beats*beat, lead=document.getElementById("clickOn").checked? 4*beat : 0.05;
  if(document.getElementById("clickOn").checked){
    const totalBeats=Math.ceil(seq.length*RH[ex.rhythm].beats/4)*4 + 4;
    for(let b=0;b<totalBeats;b++) click(b*beat, b%4===0);
  }
  seq.forEach((x,i)=>{
    const t=lead+i*dur;
    play(x.midi, t, 0.55);
    playTimers.push(setTimeout(()=>{ if(x.step!==undefined) ex.step=x.step; ex.hlMidi=x.midi; renderEx(ex.pos==="all"? {s:x.s,f:x.f} : undefined); }, t*1000));
  });
  playTimers.push(setTimeout(()=>{ ex.hlMidi=null; if(ex.pos!=="all") ex.step=-1; renderEx(); }, (lead+seq.length*dur)*1000+300));
}
document.getElementById("playScale").onclick=playRun;
/* ---- loop playback: repeats the current selection until stopped; changes to key, scale,
   position, play order, tempo or rhythm take effect from the next repetition ---- */
function loopSeq(){
  const info=scaleInfo(ex.root, ex.scale);
  let seq;
  if(ex.pos!=="all") seq=buildPath(currentSeq(info), info).map((x,i)=>({midi:x.midi, step:i, s:x.s, f:x.f}));
  else { const {run}=staffRunData(info); seq=turnAround(run).map(x=>({midi:x.midi, s:x.s, f:x.f})); }
  return (ex.repTurn || seq.length<2) ? seq : seq.slice(0,-1);   // repTurn: Sa ends one pass and starts the next (Sa Sa)
}
function loopBtnUI(){ const b=document.getElementById("loopScale"); if(!b) return; b.textContent = ex.looping? "■ Stop loop" : "🔁 Play on loop"; b.setAttribute("aria-pressed", String(!!ex.looping)); b.classList.toggle("looping", !!ex.looping); }
function loopCycle(){
  if(!ex.looping) return;
  const c=ctx(); if(!c){ ex.looping=false; loopBtnUI(); return; }
  const seq=loopSeq(); if(!seq.length){ stopPlayback(); return; }
  const beat=60/ex.tempo, per=RH[ex.rhythm].beats, dur=per*beat;
  let t0=ex.loopT; if(t0 < c.currentTime+0.02) t0=c.currentTime+0.05;
  const cycBeats=seq.length*per, gb=ex.loopBeat;
  if(document.getElementById("clickOn").checked){
    for(let k=Math.ceil(gb-1e-9); k<gb+cycBeats-1e-9; k++) click(t0+(k-gb)*beat-c.currentTime, k%4===0);
  }
  seq.forEach((x,i)=>{
    const t=t0+i*dur;
    play(x.midi, t-c.currentTime, 0.55);
    playTimers.push(setTimeout(()=>{ if(!ex.looping) return; if(x.step!==undefined) ex.step=x.step; ex.hlMidi=x.midi; renderEx(ex.pos==="all"? {s:x.s,f:x.f} : undefined); }, Math.max(0,(t-c.currentTime)*1000)));
  });
  ex.loopT=t0+seq.length*dur; ex.loopBeat=gb+cycBeats; ex.loopCount=(ex.loopCount||0)+1;
  if(playTimers.length>400) playTimers=playTimers.slice(-200);
  playTimers.push(setTimeout(loopCycle, Math.max(0,(ex.loopT-c.currentTime-0.3)*1000)));
}
function startLoop(){
  stopPlayback(); const c=ctx(); if(!c) return;
  ex.looping=true; ex.loopBeat=0; ex.loopCount=0; loopBtnUI();
  const beat=60/ex.tempo, lead=document.getElementById("clickOn").checked? 4*beat : 0.05;
  if(document.getElementById("clickOn").checked) for(let b=0;b<4;b++) click(0.05+b*beat, b===0);
  ex.loopT=c.currentTime+0.05+lead; markPracticed();
  loopCycle();
}
document.getElementById("repTurn").checked = ex.repTurn;
document.getElementById("repTurn").onchange=e=>{ ex.repTurn=e.target.checked; store.set("repTurn",ex.repTurn); ex.step=-1; renderEx(); };
document.getElementById("loopScale").onclick=()=>{ if(ex.looping) stopPlayback(); else startLoop(); };
document.getElementById("stopPlay").onclick=stopPlayback;
function stepTo(d){
  const info=scaleInfo(ex.root, ex.scale); const path=buildPath(currentSeq(info), info); if(!path.length) return;
  ex.hlMidi=null;
  ex.step = ex.step<0 ? (d>0?0:path.length-1) : mod(ex.step+d, path.length);
  play(path[ex.step].midi); renderEx();
}
document.getElementById("stepNext").onclick=()=>stepTo(1);
document.getElementById("stepPrev").onclick=()=>stepTo(-1);
document.getElementById("stepReset").onclick=()=>{ ex.step=-1; renderEx(); };
document.addEventListener("keydown",e=>{
  if(document.getElementById("view-explorer").hidden || document.getElementById("fingerBar").hidden) return;
  if(e.target.closest && e.target.closest("select,input")) return;
  if(e.key==="ArrowRight"){ e.preventDefault(); stepTo(1); } else if(e.key==="ArrowLeft"){ e.preventDefault(); stepTo(-1); }
});
function renderTab(info, path, step){
  const box=document.getElementById("tabEx"); box.innerHTML=""; if(!path.length) return;
  const colW=30, x0=34, top=14, gap=13;
  const width=x0+path.length*colW+12, height=top+5*gap+58;
  const svg=el("svg",{viewBox:`0 0 ${width} ${height}`,width,height,role:"img","aria-label":"Play order as TAB"});
  if(step>=0) el("rect",{x:x0+step*colW-2,y:2,width:colW-4,height:height-4,rx:6,fill:"var(--accent)","fill-opacity":0.18},svg);
  for(let s=1;s<=6;s++){ el("line",{x1:x0-6,x2:width-6,y1:top+(s-1)*gap,y2:top+(s-1)*gap,stroke:"var(--muted)","stroke-width":0.8},svg);
    const t=el("text",{x:6,y:top+(s-1)*gap+4,"font-size":10,fill:"var(--muted)","font-family":"var(--mono)"},svg); t.textContent=["","e","B","G","D","A","E"][s]; }
  path.forEach((x,i)=>{ const nxp=path[i+1], pvp=path[i-1]; if(pvp && nxp && ((x.midi>pvp.midi)!==(nxp.midi>x.midi))){ const lx=x0+i*colW+colW/2-2+colW/2; el("line",{x1:lx,x2:lx,y1:top-8,y2:top+5*gap+8,stroke:"var(--line)","stroke-width":1,"stroke-dasharray":"2 3"},svg); } });
  path.forEach((x,i)=>{
    const cx=x0+i*colW+colW/2-2, y=top+(x.s-1)*gap;
    el("rect",{x:cx-8,y:y-6,width:16,height:12,fill:"var(--surface)"},svg);
    const t=el("text",{x:cx,y:y+4,"text-anchor":"middle","font-size":11,"font-weight":700,fill: x.idx===0?"var(--accent)":"var(--ink)","font-family":"var(--mono)"},svg); t.textContent=x.f;
    const fg=el("text",{x:cx,y:top+5*gap+20,"text-anchor":"middle","font-size":10.5,fill:"var(--muted)","font-family":"var(--mono)","font-weight":600},svg); fg.textContent = x.finger===0?"0":x.finger;
    const lb=el("text",{x:cx,y:top+5*gap+38,"text-anchor":"middle","font-size":9.5,fill:x.idx===0?"var(--accent)":"var(--ink)","font-family":"var(--body)","font-weight":600},svg); lb.textContent=labelFor(info,x.idx,x.midi);
    const hit=el("rect",{x:cx-colW/2+2,y:0,width:colW-4,height,fill:"transparent",style:"cursor:pointer"},svg);
    hit.addEventListener("click",()=>{ ex.step=i; play(x.midi); renderEx(); });
  });
  const f1=el("text",{x:6,y:top+5*gap+20,"font-size":9,fill:"var(--muted)","font-family":"var(--body)","font-weight":700},svg); f1.textContent="fing.";
  box.appendChild(svg);
}

/* ---------- explorer panels ---------- */
ex.ptab = store.get("ptab","finger");
function showPanel(p){
  ex.ptab=p; store.set("ptab",p);
  document.querySelectorAll(".ptab").forEach(b=>b.setAttribute("aria-selected", String(b.dataset.p===p)));
  ["finger","staff","chords","backing","arp","facts"].forEach(k=>{ document.getElementById("pp-"+k).hidden = k!==p; });
  if(ex.arp){ const was=ex.arp.on; ex.arp.on = p==="arp"; if(ex.arp.on) ex.chord=null; if(was!==ex.arp.on && typeof renderEx==="function" && document.getElementById("view-explorer") && !document.getElementById("view-explorer").hidden) renderEx(); }
}
document.querySelectorAll(".ptab").forEach(b=>b.onclick=()=>showPanel(b.dataset.p));

/* ---------- chords of the key ---------- */
const ROMAN=["I","II","III","IV","V","VI","VII"];
function chordsOf(info){
  let base=info.notes;
  if(base.length!==7) base = scaleInfo(info.root, info.sc.k===5 ? "minor" : "major").notes;
  return base.map((r,i)=>{
    const t=base[(i+2)%7], f=base[(i+4)%7];
    const third=mod(t.pc-r.pc,12), fifth=mod(f.pc-r.pc,12);
    const q = third===4&&fifth===7?"maj": third===3&&fifth===7?"min": third===3&&fifth===6?"dim": third===4&&fifth===8?"aug":"other";
    const rn = (q==="min"||q==="dim") ? ROMAN[i].toLowerCase() : ROMAN[i];
    const suf = {maj:"",min:"m",dim:"°",aug:"+",other:"(sus)"}[q];
    return {i, q, rn: rn + (q==="dim"?"°": q==="aug"?"+":""), name: nname(r)+suf, notes:[r,t,f], pcs:[r.pc,t.pc,f.pc], degs:[r.iv,t.iv,f.iv]};
  });
}
function emphasise(marks, info){
  const chordIdx = ex.btChord!==null && ex.btChord!==undefined ? ex.btChord : ex.chord;
  const ch = chordIdx!==null && chordIdx!==undefined ? chordsOf(info)[chordIdx] : null;
  const out = marks.map(m=>{
    const pc=(OPEN[m.s]+m.f)%12;
    const o={...m};
    if(ch && !ch.pcs.includes(pc)) o.dim=true;
    if(ex.changed && ex.changed.pcs.includes(pc) && !o.dim) o.changed=true;
    return o;
  });
  return (ex.arp && ex.arp.on) ? arpEmphasis(out, info) : out;
}
function strum(pcs, when, vol=0.26, gap=0.018){
  const bass = 40 + mod(pcs[0]-4,12);
  const up = pcs.map(pc=> 52 + mod(pc-4,12)).sort((a,b)=>a-b);
  play(bass, when, vol*1.1);
  up.forEach((m,k)=>play(m, when+0.01+k*gap, vol));
}
function renderChordsPanel(info){
  const chords=chordsOf(info);
  const tonic=chords[0];
  document.getElementById("chordsTitle").textContent = `Chords of ${nname(info.notes[0])} ${tonic.q==="min"?"minor":"major"}` + (info.notes.length!==7? ` (built from the full ${tonic.q==="min"?"natural minor":"major"} scale)` : "");
  const box=document.getElementById("chordChips"); box.innerHTML="";
  chords.forEach(c=>{
    const b=document.createElement("button"); b.type="button"; b.className="chord "+(c.q==="maj"?"maj":c.q==="min"?"min":"");
    b.setAttribute("aria-pressed", String(ex.chord===c.i));
    b.innerHTML=`<span class="rn">${c.rn}</span><span class="cn">${c.name}</span>`;
    b.onclick=()=>{ ctx(); strum(c.pcs, 0); ex.chord = ex.chord===c.i? null : c.i; renderEx(); };
    box.appendChild(b);
  });
  const info2=document.getElementById("chordInfo");
  if(ex.chord!==null && ex.chord!==undefined){
    const c=chords[ex.chord];
    info2.innerHTML = `<b>${c.rn} = ${c.name}</b>: ${c.notes.map(nname).join(" · ")} (scale degrees ${c.degs.map(d=>DEG[d]).join(", ")}; ${c.degs.map(d=>SAR[d]).join(" ")}). These notes stay bright on the fretboard; the rest are dimmed. Tap again to clear.`;
  } else info2.textContent = "Tap a chord to hear it and see its three notes on the fretboard. Capitals are major chords, lower case minor, ° diminished.";
  drawMiniCircle(info);
  const cm=document.getElementById("changeMsg");
  cm.innerHTML = ex.changed ? ex.changed.msg : `Step one fifth up or down the circle to see which single note changes.`;
}
function drawMiniCircle(info, svgEl){
  const svg=svgEl||document.getElementById("miniCircle"); svg.innerHTML="";
  const sel=CIRC.indexOf(info.parent), near=[mod(sel-1,12), sel, mod(sel+1,12)];
  const numO={[mod(sel-1,12)]:"IV",[sel]:"I",[mod(sel+1,12)]:"V"}, numI={[mod(sel-1,12)]:"ii",[sel]:"vi",[mod(sel+1,12)]:"iii"};
  const isMinorScale = info.sc.k===5;
  CIRC.forEach((pc,i)=>{
    const a0=(i-0.5)*Math.PI/6, a1=(i+0.5)*Math.PI/6, am=i*Math.PI/6;
    const pi=scaleInfo(pc,"major"), inKey=near.includes(i);
    const outerSel = i===sel && !isMinorScale, innerSel = i===sel && isMinorScale;
    const g=el("g",{class:"wedge",role:"button",tabindex:0,"aria-label":nname(pi.pmaj[0])+" major"},svg);
    el("path",{d:wedgePath(84,134,a0,a1,140,140),fill:"var(--surface)"},g);
    el("path",{d:wedgePath(84,134,a0,a1,140,140),fill: outerSel?"var(--accent)": inKey?"var(--accent)":"var(--chip)","fill-opacity": outerSel?1: inKey?0.28:1,stroke:"var(--surface)","stroke-width":2},g);
    const t=el("text",{x:140+104*Math.sin(am),y:140-104*Math.cos(am)+5,"text-anchor":"middle","font-size":pc===6?11:14,"font-weight":700,fill: outerSel?"var(--accent-ink)":"var(--ink)","font-family":"var(--display)",style:"pointer-events:none"},g);
    t.textContent = pc===6? "F♯/G♭" : nname(pi.pmaj[0]);
    if(numO[i]){ const r=el("text",{x:140+124*Math.sin(am),y:140-124*Math.cos(am)+4,"text-anchor":"middle","font-size":9.5,"font-weight":700,fill: outerSel?"var(--accent-ink)":"var(--ink)","font-family":"var(--mono)",style:"pointer-events:none"},g); r.textContent=numO[i]; }
    g.addEventListener("click",()=>{ ex.root=pc; ex.scale="major"; ex.chord=null; ex.changed=null; store.set("root",pc); store.set("scale","major"); renderEx(); });
    const mi=pi.pmaj[5];
    const g2=el("g",{class:"wedge",role:"button",tabindex:0,"aria-label":nname(mi)+" minor"},svg);
    el("path",{d:wedgePath(46,82,a0,a1,140,140),fill:"var(--surface)"},g2);
    el("path",{d:wedgePath(46,82,a0,a1,140,140),fill: innerSel?"var(--note)": inKey?"var(--note)":"var(--bg)","fill-opacity": innerSel?1: inKey?0.3:1,stroke:"var(--surface)","stroke-width":2},g2);
    const t2=el("text",{x:140+64*Math.sin(am),y:140-64*Math.cos(am)+4,"text-anchor":"middle","font-size":pc===6?8:10.5,"font-weight":700,fill: innerSel?"#fff":"var(--note)","font-family":"var(--body)",style:"pointer-events:none"},g2);
    t2.textContent = nname(mi)+"m";
    if(numI[i] && !innerSel){ const r=el("text",{x:140+64*Math.sin(am),y:140-64*Math.cos(am)+15,"text-anchor":"middle","font-size":8.5,"font-weight":700,fill:"var(--muted)","font-family":"var(--mono)",style:"pointer-events:none"},g2); r.textContent=numI[i]; }
    g2.addEventListener("click",()=>{ ex.root=mi.pc; ex.scale="minor"; ex.chord=null; ex.changed=null; store.set("root",mi.pc); store.set("scale","minor"); renderEx(); });
  });
  const c=el("text",{x:140,y:144,"text-anchor":"middle","font-size":10.5,fill:"var(--muted)","font-family":"var(--body)"},svg); c.textContent = info.sigCount? `${info.sigCount}${info.flats?"♭":"♯"}` : "no ♯/♭";
}
function moveFifth(dir){
  const before=scaleInfo(ex.root, ex.scale);
  ex.root = mod(ex.root + (dir>0?7:5), 12); store.set("root",ex.root);
  const after=scaleInfo(ex.root, ex.scale);
  const oldPcs=before.notes.map(n=>n.pc);
  const changed=after.notes.filter(n=>!oldPcs.includes(n.pc));
  const pairs=changed.map(n=>{ const o=before.notes.find(b=>b.letter===n.letter); return {from:o, to:n}; });
  const kname=i=>`${nname(i.notes[0])} ${i.sc.name.split(" (")[0].toLowerCase()}`;
  let msg = `${kname(before)} → <b>${kname(after)}</b>: `;
  msg += pairs.length===0 ? "same notes." : pairs.map(p=> p.from? `every ${nname(p.from)} becomes <b>${nname(p.to)}</b>` : `<b>${nname(p.to)}</b> is new`).join(", ") + ". Everything else stays.";
  const sg=i=> i.sigCount? `${i.sigCount}${i.flats?"♭":"♯"}` : "none";
  if(sg(after)!==sg(before)) msg += ` Key signature: ${sg(before)} → ${sg(after)}.`;
  ex.changed={pcs:changed.map(n=>n.pc), msg}; ex.chord=null; ex.step=-1;
  ctx(); pairs.forEach(p=>{ if(p.from){ play(52+mod(p.from.pc-4,12),0,0.5); play(52+mod(p.to.pc-4,12),0.45,0.5); } });
  renderEx();
}
document.getElementById("fifthUp").onclick=()=>moveFifth(1);
document.getElementById("fifthDown").onclick=()=>moveFifth(-1);

/* ---------- backing track ---------- */
const PROGS_MAJ=[["I–V–vi–IV",[0,4,5,3]],["I–vi–IV–V",[0,5,3,4]],["vi–IV–I–V",[5,3,0,4]],["I–IV–V–IV",[0,3,4,3]],["ii–V–I–I",[1,4,0,0]]];
const PROGS_MIN=[["i–VI–VII–i",[0,5,6,0]],["i–iv–v–i",[0,3,4,0]],["i–VI–III–VII",[0,5,2,6]],["i–iv–VII–III",[0,3,6,2]],["i–VII–VI–VII",[0,6,5,6]]];
ex.prog = store.get("prog",0); ex.bars = store.get("bars",1); ex.btChord=null;
const bt={on:false, timer:null, next:0, bar:0, uiTimers:[]};
function progsFor(info){ return chordsOf(info)[0].q==="min" ? PROGS_MIN : PROGS_MAJ; }
function renderBackingPanel(info){
  const progs=progsFor(info), chords=chordsOf(info);
  if(ex.prog>=progs.length) ex.prog=0;
  chipGroup("progChips", progs.map((p,i)=>[i,p[0]]), ex.prog, v=>{ ex.prog=v; store.set("prog",v); bt.bar=0; renderEx(); });
  chipGroup("barsChips", [[1,"1"],[2,"2"]], ex.bars, v=>{ ex.bars=v; store.set("bars",v); renderEx(); });
  const seq=progs[ex.prog][1];
  const box=document.getElementById("progShow"); box.innerHTML="";
  seq.forEach((ci,k)=>{ const c=chords[ci]; const d=document.createElement("div"); d.className="chord "+(c.q==="maj"?"maj":c.q==="min"?"min":"")+(bt.on && ex.btStep===k?" now":""); d.innerHTML=`<span class="rn">${c.rn}</span><span class="cn">${c.name}</span>`; box.appendChild(d); });
  document.getElementById("btReadout").textContent = bt.on && ex.btChord!==null ? `Now: ${chords[ex.btChord].name} (${chords[ex.btChord].rn}) · ${chords[ex.btChord].notes.map(nname).join(" ")}` : `${seq.map(i=>chords[i].name).join(" → ")} in ${nname(info.notes[0])}`;
}
function scheduleBar(barNo, t){
  const info=scaleInfo(ex.root, ex.scale), chords=chordsOf(info), seq=progsFor(info)[ex.prog][1];
  const step=Math.floor(barNo/ex.bars)%seq.length, c=chords[seq[step]], beat=60/ex.tempo;
  const clickOn=document.getElementById("clickOn").checked;
  for(let b=0;b<4;b++){
    const tb=t+b*beat;
    if(b===0 || b===2){ const bass=40+mod(c.pcs[0]-4,12); play(b===0?bass:(bass+7<=52?bass+7:bass-5), tb, 0.34); }
    c.pcs.map(pc=>52+mod(pc-4,12)).sort((x,y)=>x-y).forEach((m,k)=>play(m, tb+0.012+k*0.016, b===0?0.24:0.15));
    if(clickOn) click(tb-ctx().currentTime, b===0);
  }
  const delay=Math.max(0,(t-ctx().currentTime)*1000);
  bt.uiTimers.push(setTimeout(()=>{ if(!bt.on) return; ex.btChord=seq[step]; ex.btStep=step; renderEx(); }, delay));
}
function tick(){
  if(!bt.on) return; const c=ctx(); const beat=60/ex.tempo;
  while(bt.next < c.currentTime+0.5){ scheduleBar(bt.bar, bt.next); bt.next += 4*beat; bt.bar++; }
  bt.timer=setTimeout(tick, 120);
}
function startBacking(){
  stopPlayback(); const c=ctx(); if(!c) return;
  bt.on=true; bt.bar=0; bt.next=c.currentTime+0.15; ex.chord=null; tick();
  document.getElementById("btPlay").textContent="▶ Playing…";
}
function stopBacking(){
  bt.on=false; clearTimeout(bt.timer); bt.uiTimers.forEach(clearTimeout); bt.uiTimers=[]; ex.btChord=null; ex.btStep=null;
  document.getElementById("btPlay").textContent="▶ Play backing track";
}
document.getElementById("btPlay").onclick=startBacking;
document.getElementById("btStop").onclick=()=>stopPlayback();

/* ---------- circle of fifths ---------- */
const CIRC = [0,7,2,9,4,11,6,1,8,3,10,5];
let cKey = 0;
function wedgePath(r0,r1,a0,a1,cx=200,cy=200){
  const p=(r,a)=>[cx+r*Math.sin(a), cy-r*Math.cos(a)];
  const [x0,y0]=p(r1,a0),[x1,y1]=p(r1,a1),[x2,y2]=p(r0,a1),[x3,y3]=p(r0,a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`;
}
function renderCircle(){
  const svg=document.getElementById("circle"); svg.innerHTML="";
  const sel = CIRC.indexOf(cKey);
  const near = new Set([mod(sel-1,12), sel, mod(sel+1,12)]);
  CIRC.forEach((pc,i)=>{
    const a0=(i-0.5)*Math.PI/6, a1=(i+0.5)*Math.PI/6, am=i*Math.PI/6;
    const info=scaleInfo(pc,"major");
    const inKey=near.has(i), isSel=i===sel;
    const g=el("g",{class:"wedge",tabindex:0,role:"button","aria-label":`${nname(info.pmaj[0])} major`},svg);
    if(inKey && !isSel) el("path",{d:wedgePath(118,176,a0,a1),fill:"var(--surface)"},g);
    el("path",{d:wedgePath(118,176,a0,a1),fill: isSel||inKey?"var(--accent)":"var(--chip)","fill-opacity": isSel?1: inKey?0.28:1,stroke:"var(--surface)","stroke-width":2},g);
    const t=el("text",{x:200+147*Math.sin(am),y:200-147*Math.cos(am)+6,"text-anchor":"middle","font-size":pc===6?14:18,"font-weight":700,fill:isSel?"var(--accent-ink)":"var(--ink)","font-family":"var(--display)",style:"pointer-events:none"},g);
    t.textContent = pc===6 ? "F♯/G♭" : nname(info.pmaj[0]);
    g.addEventListener("click",()=>{ cKey=pc; renderCircle(); });
    g.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); cKey=pc; renderCircle(); }});
    const mi=info.pmaj[5];
    const g2=el("g",{class:"wedge",tabindex:0,role:"button","aria-label":`${nname(mi)} minor`},svg);
    if(inKey) el("path",{d:wedgePath(70,116,a0,a1),fill:"var(--surface)"},g2);
    el("path",{d:wedgePath(70,116,a0,a1),fill: inKey?"var(--note)":"var(--bg)","fill-opacity": inKey?0.3:1,stroke:"var(--surface)","stroke-width":2},g2);
    const t2=el("text",{x:200+93*Math.sin(am),y:200-93*Math.cos(am)+5,"text-anchor":"middle","font-size":pc===6?10.5:13,"font-weight":700,fill:"var(--note)","font-family":"var(--body)",style:"pointer-events:none"},g2);
    t2.textContent = nname(mi)+"m";
    g2.addEventListener("click",()=>{ cKey=pc; renderCircle(); });
    const t3=el("text",{x:200+190*Math.sin(am),y:200-190*Math.cos(am)+4,"text-anchor":"middle","font-size":11,fill:"var(--muted)","font-family":"var(--mono)"},svg);
    t3.textContent = info.sigCount ? info.sigCount+(info.flats?"♭":"♯") : "0";
  });
  const c1=el("text",{x:200,y:196,"text-anchor":"middle","font-size":13,fill:"var(--muted)","font-family":"var(--body)"},svg); c1.textContent="circle of";
  const c2=el("text",{x:200,y:216,"text-anchor":"middle","font-size":19,"font-weight":700,fill:"var(--ink)","font-family":"var(--display)"},svg); c2.textContent="fifths";
  const info=scaleInfo(cKey,"major");
  document.getElementById("cTitle").textContent = `${nname(info.pmaj[0])} major · ${nname(info.pmaj[5])} minor`;
  document.getElementById("cSub").textContent = info.sigCount===0 ? "No sharps or flats." : `${info.sigCount} ${info.flats?"flat":"sharp"}${info.sigCount>1?"s":""}: ${info.pmaj.filter(n=>n.acc).map(nname).join(" ")}`;
  const sb=document.getElementById("cStaff"); sb.innerHTML="";
  const sn=[]; let oct=4, prev=-1;
  info.pmaj.concat([info.pmaj[0]]).forEach((n,i)=>{ if(i>0 && n.letter<=prev) oct++; prev=n.letter; sn.push({letter:n.letter,oct,label:nname(n),color:(i===0||i===7)?"var(--accent)":null}); });
  sb.appendChild(staffSVG(sn, info, {step:34,label:"Key signature and scale"}));
  const L=CIRC.indexOf(cKey);
  const facts=[["Neighbours", `${nname(scaleInfo(CIRC[mod(L-1,12)],"major").pmaj[0])} (IV) and ${nname(scaleInfo(CIRC[mod(L+1,12)],"major").pmaj[0])} (V)`],
    ["Relative minor", `${nname(info.pmaj[5])} minor, same notes`],
    ["Parallel minor", `${nname(info.pmaj[0])} minor, 3 steps anticlockwise`],
    ["Capo idea", capoIdea(cKey)]];
  const dl=document.getElementById("cFacts"); dl.innerHTML="";
  facts.forEach(([k,v])=>{ const dt=document.createElement("dt"); dt.textContent=k; const dd=document.createElement("dd"); dd.textContent=v; dl.append(dt,dd); });
  const romans=["I","ii","iii","IV","V","vi","vii°"], q=["","m","m","","","m","°"];
  const tb=document.getElementById("cChords");
  tb.innerHTML = "<tr>"+romans.map(r=>`<th>${r}</th>`).join("")+"</tr><tr>"+info.pmaj.map((n,i)=>`<td style="color:${[0,3,4].includes(i)?"var(--accent)":i===6?"var(--muted)":"var(--note)"}">${nname(n)}${q[i]}</td>`).join("")+"</tr>";
}
function capoIdea(pc){
  const easy={0:"C",7:"G",2:"D",9:"A",4:"E"}; const out=[];
  for(const [e,nm] of Object.entries(easy)){ const c=mod(pc-+e,12); if(c>0 && c<=5) out.push(`${nm} shapes, capo ${c}`); if(c===0) out.unshift("open shapes, no capo"); }
  return out.slice(0,2).join(" · ");
}
document.getElementById("cOpenMaj").onclick=()=>{ ex.step=-1; ex.chord=null; ex.changed=null; ex.root=cKey; ex.scale="major"; ex.pos="all"; show("explorer"); renderEx(); };
document.getElementById("cOpenMin").onclick=()=>{ ex.step=-1; ex.chord=null; ex.changed=null; ex.root=mod(cKey+9,12); ex.scale="minor"; ex.pos="all"; show("explorer"); renderEx(); };
document.getElementById("cPlay").onclick=()=>{
  const r = 48 + mod(cKey,12); const chord=(root,third)=>[root, root+third, root+7, root+12];
  [[0,4],[5,4],[7,4],[0,4]].forEach(([iv,th],k)=> chord(r+iv>59? r+iv-12 : r+iv, th).forEach((m,j)=>play(m, k*0.9+j*0.03, 0.32)));
};

/* ---------- drills ---------- */
const boardDr=document.getElementById("boardDr");
const dr = { mode:"find", acc: store.get("acc","nat"), range: store.get("range","12"), target:null, start:0, correct:0, tries:0, streak:0, best:store.get("best",0), times:[], locked:false };
buildBoard(boardDr, (s,f)=>drillClick(s,f));
function maxFret(){ return dr.range==="3"?3: dr.range==="5"?5 : dr.range==="12"?12 : 17; }
function rnd(n){ return Math.floor(Math.random()*n); }
function pickPc(){ let pc; do{ pc=rnd(12); }while(dr.acc==="nat" && !isNat(pc)); return pc; }
function nameOf(pc){ return isNat(pc)? SHARP[pc] : SHARP[pc]+"/"+FLAT[pc]; }
function newQ(){
  dr.locked=false; setFb("",""); const mf=maxFret();
  const isChord = dr.mode.charAt(0)==="c" && dr.mode!=="find";
  if(!isChord){ document.getElementById("optPad").hidden=true; document.getElementById("changeBox").hidden=true; document.getElementById("chordDrillBox").innerHTML=""; if(typeof stopChange==="function") stopChange(false); }
  if(EAR_MODES.includes(dr.mode) || RD_MODES.includes(dr.mode)){ document.getElementById("skip").textContent="Skip"; earQ(); return; }
  if(isChord){ document.getElementById("staffDrill").hidden=true; document.getElementById("namepad").hidden=true; document.getElementById("skip").textContent="Skip"; chordQ(); return; }
  document.getElementById("staffDrill").hidden = dr.mode!=="read" && dr.mode!=="staff";
  document.getElementById("namepad").hidden = dr.mode!=="name" && dr.mode!=="staff";
  document.getElementById("skip").textContent = "Skip";
  if(dr.mode==="staff"){ if(!dr.quiz || dr.quiz.i>=dr.quiz.run.length) startQuiz(); else renderQuiz(); dr.start=performance.now(); return; }
  if(dr.mode==="find"){
    const s=1+rnd(6); let pc;
    do{ pc=pickPc(); }while(![...Array(mf+1).keys()].some(f=>(OPEN[s]+f)%12===pc));
    dr.target={s,pc};
    document.getElementById("prompt").innerHTML = `Find <b>${nameOf(pc)}</b> on string ${s} (${["","high e","B","G","D","A","low E"][s]})`;
    drawMarks(boardDr, [{s,f:0,cls:"ghost",small:true}]);
    document.getElementById("drillHint").textContent="Tap the fret. Frets 0 to "+mf+". Fret 12 has the same names as the open strings.";
  } else if(dr.mode==="read"){
    const cands=[]; for(let s=1;s<=6;s++) for(let f=0;f<=mf;f++){ const m=OPEN[s]+f; if(dr.acc==="nat" && !isNat(m%12)) continue; cands.push(m); }
    const m=cands[rnd(cands.length)]; dr.target={midi:m};
    const pc=m%12; const useFlat = !isNat(pc) && Math.random()<0.5;
    const letter = LETTERS.indexOf(((useFlat?FLAT:SHARP)[pc])[0]);
    const acc = isNat(pc)?null:(useFlat?-1:1);
    const natMidi = m - (acc||0);
    const oct = Math.floor(natMidi/12) - 1 + 1; // written one octave above sounding
    const box=document.getElementById("staffDrill"); box.innerHTML="";
    box.appendChild(staffSVG([{letter,oct,showAcc:acc}], null, {label:"Note to find"}));
    document.getElementById("prompt").innerHTML = `Play this written note <b>at the right octave</b>`;
    drawMarks(boardDr, []);
    document.getElementById("drillHint").textContent="Guitar staff sounds one octave lower than written. Any string works if the pitch is exact.";
  } else {
    let s,f; do{ s=1+rnd(6); f=rnd(mf+1); }while(dr.acc==="nat" && !isNat((OPEN[s]+f)%12));
    dr.target={s,f,pc:(OPEN[s]+f)%12};
    document.getElementById("prompt").innerHTML = `Name the <b>highlighted</b> note`;
    drawMarks(boardDr, [{s,f,cls:"hl",label:"?"}]);
    renderPad();
    document.getElementById("drillHint").textContent="Say the name out loud before you tap. Sharps and flats both count.";
  }
  dr.start=performance.now();
}
/* ---------- staff quiz: names hidden until answered ---------- */
dr.qsrc = store.get("qsrc","explorer"); dr.qans = store.get("qans","name"); dr.quiz=null;
function startQuiz(){
  const save={root:ex.root, scale:ex.scale, pos:ex.pos, order:ex.order};
  if(dr.qsrc==="random"){ ex.root=rnd(12); ex.scale=Math.random()<0.5?"major":"minor"; ex.pos=rnd(5); ex.order="two"; }
  const info=scaleInfo(ex.root, ex.scale); const {run}=staffRunData(info);
  const desc = `${nname(info.notes[0])} ${info.sc.name.split(" (")[0].toLowerCase()}` + (ex.pos==="all"? "" : `, position ${ex.pos+1}`);
  Object.assign(ex, save);
  dr.quiz={info, run, i:0, answered:[], first:0, wrongNow:false, desc};
  renderQuiz();
}
function renderQuiz(){
  const q=dr.quiz, info=q.info, done=q.i>=q.run.length;
  const notes=q.run.map((x,i)=>{
    const n=info.notes[x.idx]; const oct=Math.floor((x.midi+12-n.acc)/12)-1;
    const lab = i<q.i ? (dr.qans==="sar"? SAR[n.iv] : nname(n)) : i===q.i ? "?" : "";
    return {letter:n.letter, oct, acc:n.acc, label:lab, hl: i===q.i, color: i<q.i? (q.answered[i]?"var(--good)":"var(--bad)") : null,
      onClick: i<q.i ? ()=>play(x.midi) : null};
  });
  const box=document.getElementById("staffDrill"); box.innerHTML="";
  box.appendChild(staffRun(notes, info, {rhythm:"w", free:true, label:"Staff quiz"}));
  if(done){
    document.getElementById("prompt").innerHTML = `Round complete: <b>${q.first}/${q.run.length}</b> right first time`;
    setFb(`It was ${q.desc}. Check the key signature: ${info.sigCount? info.pmaj.filter(n=>n.acc).map(nname).join(" ") : "no sharps or flats"}.`, q.first===q.run.length?"ok":"");
    document.getElementById("skip").textContent = "New round";
    renderQuizPad(true);
    return;
  }
  document.getElementById("prompt").innerHTML = `Name the <b>highlighted</b> note · ${q.i+1} of ${q.run.length}`;
  document.getElementById("drillHint").textContent = dr.qans==="sar" ? "Answer in sargam relative to the key's Sa. Read the key signature first: it decides which notes are sharp or flat." : "Read the key signature first: a ♯ or ♭ there changes every note on that line or space. Correct answers turn green on the staff and show on the fretboard.";
  renderQuizPad(false);
}
function renderQuizPad(disabled){
  const pad=document.getElementById("namepad"); pad.innerHTML="";
  const root=dr.quiz.info.notes[0].pc;
  for(let k=0;k<12;k++){
    const b=document.createElement("button"); b.className="chip"; b.type="button";
    if(dr.qans==="sar"){ b.textContent=SAR[k]; b.onclick=()=>answerQuiz(mod(root+k,12), b); }
    else { b.textContent=nameOf(k); b.onclick=()=>answerQuiz(k, b); }
    b.disabled=disabled; pad.appendChild(b);
  }
}
function answerQuiz(pc, btn){
  const q=dr.quiz; if(!q || q.i>=q.run.length) return;
  const x=q.run[q.i], n=q.info.notes[x.idx];
  if(pc===x.midi%12){
    play(x.midi); score(true);
    q.answered[q.i]=!q.wrongNow; if(!q.wrongNow) q.first++;
    setFb(`Yes: ${nname(n)} (${SAR[n.iv]}), played at string ${x.s} fret ${x.f}.`,"ok");
    drawMarks(boardDr,[{s:x.s,f:x.f,cls:"good",label:nname(n)}]);
    q.i++; q.wrongNow=false; dr.start=performance.now(); renderQuiz();
  } else {
    score(false); q.wrongNow=true; btn.disabled=true;
    setFb(dr.qans==="sar" ? `Not ${SAR[mod(pc-q.info.notes[0].pc,12)]}. Count lines and spaces up from Sa.` : `Not ${nameOf(pc)}. Count from a line you know (bottom line E, top line F), then apply the key signature.`, "no");
  }
}
function renderPad(){
  const pad=document.getElementById("namepad"); pad.innerHTML="";
  for(let pc=0;pc<12;pc++){ const b=document.createElement("button"); b.className="chip"; b.type="button"; b.textContent=nameOf(pc); b.onclick=()=>answerName(pc,b); pad.appendChild(b); }
}
function setFb(t,c){ const f=document.getElementById("feedback"); f.textContent=t; f.className="feedback "+c; }
function score(ok){
  try{ recordStat(dr.mode, ok); }catch(e){}
  dr.tries++;
  if(ok){ dr.correct++; dr.streak++; dr.times.push((performance.now()-dr.start)/1000); if(dr.streak>dr.best){ dr.best=dr.streak; store.set("best",dr.best); } }
  else dr.streak=0;
  document.getElementById("sCorrect").textContent=`${dr.correct}/${dr.tries}`;
  document.getElementById("sStreak").textContent=dr.streak;
  document.getElementById("sBest").textContent=dr.best;
  const t=dr.times.slice(-20); document.getElementById("sTime").textContent = t.length? (t.reduce((a,b)=>a+b,0)/t.length).toFixed(1)+"s" : "–";
}
function drillClick(s,f){
  play(OPEN[s]+f);
  if(dr.mode==="cBuild"){ buildClick(s,f); return; }
  if(dr.mode==="eMel" || dr.mode==="rSight"){ earBoardClick(s,f); return; }
  if(dr.locked || dr.mode==="name" || dr.mode.charAt(0)==="c") return;
  const m=OPEN[s]+f;
  if(dr.mode==="find"){
    if(s!==dr.target.s){ setFb("That's string "+s+". Use string "+dr.target.s+".","no"); return; }
    const ok = m%12===dr.target.pc && f<=maxFret();
    try{ if(ok) recordHeat(s,f,true); else { for(let ff=0; ff<=maxFret(); ff++) if((OPEN[s]+ff)%12===dr.target.pc){ recordHeat(s,ff,false); break; } } }catch(e){}
    if(ok){ dr.locked=true; score(true); setFb(`Yes: ${nameOf(dr.target.pc)} at fret ${f}.`,"ok"); drawMarks(boardDr,[{s,f,cls:"good",label:SHARP[m%12]}]); setTimeout(newQ,750); }
    else { score(false); setFb(`That's ${nameOf(m%12)}. Try again.`,"no"); drawMarks(boardDr,[{s,f,cls:"bad",label:SHARP[m%12],small:true}]); }
  } else if(dr.mode==="read"){
    if(m===dr.target.midi){
      dr.locked=true; score(true);
      const all=[]; for(let ss=1;ss<=6;ss++) for(let ff=0;ff<=FRETS;ff++) if(OPEN[ss]+ff===m) all.push({s:ss,f:ff,cls:(ss===s&&ff===f)?"good":"note",label:SHARP[m%12]});
      setFb(`Correct. The same pitch is also at the other ${all.length-1} marked spot${all.length===2?"":"s"}.`,"ok"); drawMarks(boardDr,all); setTimeout(newQ,1500);
    } else {
      score(false);
      const msg = m%12===dr.target.midi%12 ? `Right note name, wrong octave (${m>dr.target.midi?"too high":"too low"}).` : `That's ${nameOf(m%12)}. Try again.`;
      setFb(msg,"no"); drawMarks(boardDr,[{s,f,cls:"bad",label:SHARP[m%12],small:true}]);
    }
  }
}
function answerName(pc,btn){
  if(dr.locked) return;
  play(OPEN[dr.target.s]+dr.target.f);
  try{ recordHeat(dr.target.s, dr.target.f, pc===dr.target.pc); }catch(e){}
  if(pc===dr.target.pc){ dr.locked=true; score(true); setFb(`Yes: ${nameOf(pc)}.`,"ok"); drawMarks(boardDr,[{s:dr.target.s,f:dr.target.f,cls:"good",label:SHARP[pc]}]); setTimeout(newQ,700); }
  else { score(false); setFb(`Not ${nameOf(pc)}. Count from the nearest landmark.`,"no"); btn.disabled=true; }
}
function renderDrillCtl(){
  chipGroup("drillChips", [["find","Find the note"],["read","Read the staff"],["name","Name the note"],["staff","Staff quiz"]], dr.mode, v=>{ dr.mode=v; renderDrillCtl(); newQ(); });
  chipGroup("drillChips2", [["cEar","Chord by ear"],["cShape","Name the shape"],["cBuild","Build the chord"],["cChange","One-minute changes"]], dr.mode, v=>{ dr.mode=v; renderDrillCtl(); newQ(); });
  chipGroup("drillChips3", [["eInt","Intervals"],["eDeg","Scale degrees"],["eMel","Melody dictation"]], dr.mode, v=>{ dr.mode=v; renderDrillCtl(); newQ(); });
  chipGroup("drillChips4", [["rTap","Rhythm tap"],["rSight","Sight-reading"]], dr.mode, v=>{ dr.mode=v; renderDrillCtl(); newQ(); });
  const earMode = EAR_MODES.includes(dr.mode) || RD_MODES.includes(dr.mode);
  document.getElementById("eSetCtl").hidden = !earMode; document.getElementById("eSet2Ctl").hidden = !(dr.mode==="eInt");
  if(dr.mode==="eInt"){ chipGroup("eSetChips", [["easy","Common intervals"],["all","All 12"]], dr.elvl, v=>{ dr.elvl=v; store.set("elvl",v); renderDrillCtl(); newQ(); }); document.getElementById("eSet2Lbl").textContent="Direction"; chipGroup("eSet2Chips", [["up","Rising"],["down","Falling"],["together","Together"],["mix","Mixed"]], dr.edir, v=>{ dr.edir=v; store.set("edir",v); renderDrillCtl(); newQ(); }); }
  else if(dr.mode==="eDeg") chipGroup("eSetChips", [["7","Shuddh swaras (7)"],["12","All 12 swaras"]], dr.edeg, v=>{ dr.edeg=v; store.set("edeg",v); renderDrillCtl(); newQ(); });
  else if(dr.mode==="eMel") chipGroup("eSetChips", [[3,"3 notes"],[4,"4 notes"],[5,"5 notes"],[6,"6 notes"]], dr.elen, v=>{ dr.elen=v; store.set("elen",v); renderDrillCtl(); newQ(); });
  else if(dr.mode==="rTap") chipGroup("eSetChips", [[8,"Eighth notes"],[16,"Sixteenth notes"]], dr.rdiv, v=>{ dr.rdiv=v; store.set("rdiv",v); renderDrillCtl(); newQ(); });
  else if(dr.mode==="rSight") chipGroup("eSetChips", [0,7,2,9,4,5,10,3].map(k=>[k, KEYNAMES[k].split("/")[0]+" major"]), dr.rkey, v=>{ dr.rkey=v; store.set("rkey",v); renderDrillCtl(); newQ(); });
  const quiz = dr.mode==="staff", chordMode = ["cEar","cShape","cBuild","cChange"].includes(dr.mode) || earMode;
  document.getElementById("accCtl").hidden = quiz||chordMode; document.getElementById("rangeCtl").hidden = quiz||chordMode;
  document.getElementById("cQualCtl").hidden = !["cEar","cBuild"].includes(dr.mode);
  document.getElementById("cPairCtl").hidden = dr.mode!=="cChange";
  chipGroup("cQualChips", [["mm","Major & minor"],["mm7","+ 7th chords"],["all","+ dim, aug, sus"]], dr.cqual, v=>{ dr.cqual=v; store.set("cqual",v); renderDrillCtl(); newQ(); });
  chipGroup("cPairChips", PAIRS.map((p,i)=>[i,p[0]+" ↔ "+p[1]]), dr.pair, v=>{ dr.pair=v; store.set("pair",v); stopChange(false); renderDrillCtl(); newQ(); });
  document.getElementById("qSrcCtl").hidden = !quiz; document.getElementById("qAnsCtl").hidden = !quiz;
  chipGroup("qSrcChips", [["explorer","Scale explorer selection"],["random","Random key and position"]], dr.qsrc, v=>{ dr.qsrc=v; store.set("qsrc",v); dr.quiz=null; renderDrillCtl(); newQ(); });
  chipGroup("qAnsChips", [["name","Note names"],["sar","Sargam"]], dr.qans, v=>{ dr.qans=v; store.set("qans",v); renderDrillCtl(); if(dr.quiz) renderQuiz(); });
  chipGroup("accChips", [["nat","Naturals"],["all","All 12"]], dr.acc, v=>{ dr.acc=v; store.set("acc",v); renderDrillCtl(); newQ(); });
  chipGroup("rangeChips", [["3","0–3"],["5","0–5"],["12","0–12"],["17","0–17"]], dr.range, v=>{ dr.range=v; store.set("range",v); renderDrillCtl(); newQ(); });
}
function paintStats(){ document.getElementById("sCorrect").textContent=`${dr.correct}/${dr.tries}`; document.getElementById("sStreak").textContent=dr.streak; document.getElementById("sBest").textContent=dr.best; const t=dr.times.slice(-20); document.getElementById("sTime").textContent = t.length? (t.reduce((x,y)=>x+y,0)/t.length).toFixed(1)+"s" : "–"; }
document.getElementById("skip").onclick=()=>{
  if(dr.mode==="staff" && dr.quiz){
    const q=dr.quiz;
    if(q.i>=q.run.length){ dr.quiz=null; newQ(); return; }
    q.answered[q.i]=false; q.i++; q.wrongNow=false; dr.streak=0; paintStats(); renderQuiz(); return;
  }
  dr.streak=0; paintStats(); newQ();
};
document.getElementById("reset").onclick=()=>{ dr.correct=0; dr.tries=0; dr.streak=0; dr.times=[]; paintStats(); newQ(); };

/* ---------- chord data ---------- */
const CHORD_TYPES = [
  {id:"maj",  name:"Major",               sym:"",     ints:[0,4,7],        degs:[1,3,5],     lab:["R","3","5"],          feel:"Bright and stable. The most common chord."},
  {id:"min",  name:"Minor",               sym:"m",    ints:[0,3,7],        degs:[1,3,5],     lab:["R","♭3","5"],         feel:"Sad or serious. Major chord with the 3rd lowered one fret."},
  {id:"5",    name:"Power chord",         sym:"5",    ints:[0,7],          degs:[1,5],       lab:["R","5"],              feel:"No 3rd, so neither major nor minor. Rock and riffs."},
  {id:"7",    name:"Dominant 7th",        sym:"7",    ints:[0,4,7,10],     degs:[1,3,5,7],   lab:["R","3","5","♭7"],     feel:"Restless, wants to resolve. The V chord's natural colour; blues."},
  {id:"maj7", name:"Major 7th",           sym:"maj7", ints:[0,4,7,11],     degs:[1,3,5,7],   lab:["R","3","5","7"],      feel:"Soft, dreamy, romantic. Common in film-song intros."},
  {id:"m7",   name:"Minor 7th",           sym:"m7",   ints:[0,3,7,10],     degs:[1,3,5,7],   lab:["R","♭3","5","♭7"],    feel:"Mellow minor. Smoother than a plain minor chord."},
  {id:"sus2", name:"Suspended 2nd",       sym:"sus2", ints:[0,2,7],        degs:[1,2,5],     lab:["R","2","5"],          feel:"Open and airy; the 3rd is replaced by the 2nd."},
  {id:"sus4", name:"Suspended 4th",       sym:"sus4", ints:[0,5,7],        degs:[1,4,5],     lab:["R","4","5"],          feel:"Tense; usually resolves to the major or minor chord."},
  {id:"add9", name:"Add 9",               sym:"add9", ints:[0,4,7,2],      degs:[1,3,5,9],   lab:["R","3","5","9"],      feel:"Major chord with a shimmering extra note (the 2nd/9th)."},
  {id:"6",    name:"Major 6th",           sym:"6",    ints:[0,4,7,9],      degs:[1,3,5,6],   lab:["R","3","5","6"],      feel:"Sweet, old-fashioned major colour."},
  {id:"m6",   name:"Minor 6th",           sym:"m6",   ints:[0,3,7,9],      degs:[1,3,5,6],   lab:["R","♭3","5","6"],     feel:"Dark but elegant minor colour."},
  {id:"9",    name:"Dominant 9th",        sym:"9",    ints:[0,4,7,10,2],   degs:[1,3,5,7,9], lab:["R","3","5","♭7","9"], feel:"Funky, rich dominant sound."},
  {id:"dim",  name:"Diminished",          sym:"°",    ints:[0,3,6],        degs:[1,3,5],     lab:["R","♭3","♭5"],        feel:"Tense and unstable. Two minor 3rds stacked."},
  {id:"m7b5", name:"Half-diminished",     sym:"m7♭5", ints:[0,3,6,10],     degs:[1,3,5,7],   lab:["R","♭3","♭5","♭7"],   feel:"The vii chord of a major key; leads to the V or i."},
  {id:"dim7", name:"Diminished 7th",      sym:"°7",   ints:[0,3,6,9],      degs:[1,3,5,7],   lab:["R","♭3","♭5","𝄫7"],   feel:"Very tense, symmetric: all minor 3rds. Dramatic film moments."},
  {id:"aug",  name:"Augmented",           sym:"+",    ints:[0,4,8],        degs:[1,3,5],     lab:["R","3","♯5"],         feel:"Mysterious, rising. Two major 3rds stacked."},
];
/* Movable shapes: frets per string [6,5,4,3,2,1] relative to the root fret on the root string; null = muted.
   fingers in the same order (0 = open/none). minR = lowest root fret the shape needs. */
const MOVABLE = {
  maj:  [{n:"E-shape barre", root:6, off:[0,2,2,1,0,0],          fg:[1,3,4,2,1,1]},
         {n:"A-shape barre", root:5, off:[null,0,2,2,2,0],       fg:[0,1,3,3,3,1]}],
  min:  [{n:"Em-shape barre",root:6, off:[0,2,2,0,0,0],          fg:[1,3,4,1,1,1]},
         {n:"Am-shape barre",root:5, off:[null,0,2,2,1,0],       fg:[0,1,3,4,2,1]}],
  "5":  [{n:"Root on 6th string", root:6, off:[0,2,2,null,null,null], fg:[1,3,4,0,0,0]},
         {n:"Root on 5th string", root:5, off:[null,0,2,2,null,null], fg:[0,1,3,4,0,0]}],
  "7":  [{n:"E7-shape barre", root:6, off:[0,2,0,1,0,0],         fg:[1,3,1,2,1,1]},
         {n:"A7-shape barre", root:5, off:[null,0,2,0,2,0],      fg:[0,1,3,1,4,1]}],
  maj7: [{n:"Emaj7-shape barre", root:6, off:[0,2,1,1,0,0],      fg:[1,4,2,3,1,1]},
         {n:"Amaj7-shape barre", root:5, off:[null,0,2,1,2,0],   fg:[0,1,3,2,4,1]}],
  m7:   [{n:"Em7-shape barre", root:6, off:[0,2,0,0,0,0],        fg:[1,3,1,1,1,1]},
         {n:"Am7-shape barre", root:5, off:[null,0,2,0,1,0],     fg:[0,1,3,1,2,1]}],
  sus2: [{n:"Asus2-shape barre", root:5, off:[null,0,2,2,0,0],   fg:[0,1,3,4,1,1]}],
  sus4: [{n:"Esus4-shape barre", root:6, off:[0,2,2,2,0,0],      fg:[1,2,3,4,1,1]},
         {n:"Asus4-shape barre", root:5, off:[null,0,2,2,3,0],   fg:[0,1,2,3,4,1]}],
  add9: [{n:"Root on 5th string", root:5, off:[null,0,2,4,2,0],  fg:[0,1,2,4,3,1]}],
  "6":  [{n:"A6-shape barre", root:5, off:[null,0,2,2,2,2],      fg:[0,1,3,3,3,3]}],
  m6:   [{n:"Am6-shape", root:5, off:[null,0,2,2,1,2],           fg:[0,1,3,3,2,4]}],
  "9":  [{n:"Root on 5th string", root:5, off:[null,0,-1,0,0,0], fg:[0,2,1,3,3,3]}],
  dim:  [{n:"Root on 5th string", root:5, off:[null,0,1,2,1,null],fg:[0,1,2,4,3,0]}],
  m7b5: [{n:"Root on 6th string", root:6, off:[0,null,0,0,-1,null],fg:[2,0,3,4,1,0]},
         {n:"Root on 5th string", root:5, off:[null,0,1,0,1,null],fg:[0,1,2,1,3,0]}],
  dim7: [{n:"Root on 6th string", root:6, off:[0,null,-1,0,-1,null],fg:[2,0,1,3,1,0]},
         {n:"Root on 5th string", root:5, off:[null,0,1,-1,1,null],fg:[0,2,3,1,4,0]}],
  aug:  [{n:"Root on 6th string", root:6, off:[0,null,2,1,1,null], fg:[1,0,4,2,3,0]},
         {n:"Root on 5th string", root:5, off:[null,0,3,2,2,null], fg:[0,1,4,2,3,0]}],
};
/* Open-position shapes: [rootPc, type, frets 6..1 (null = muted), fingers] */
const OPEN_SHAPES = [
  [0,"maj",[null,3,2,0,1,0],[0,3,2,0,1,0]], [9,"maj",[null,0,2,2,2,0],[0,0,1,2,3,0]], [7,"maj",[3,2,0,0,0,3],[2,1,0,0,0,3]],
  [4,"maj",[0,2,2,1,0,0],[0,2,3,1,0,0]],   [2,"maj",[null,null,0,2,3,2],[0,0,0,1,3,2]],
  [9,"min",[null,0,2,2,1,0],[0,0,2,3,1,0]], [4,"min",[0,2,2,0,0,0],[0,2,3,0,0,0]], [2,"min",[null,null,0,2,3,1],[0,0,0,2,3,1]],
  [0,"7",[null,3,2,3,1,0],[0,3,2,4,1,0]],   [9,"7",[null,0,2,0,2,0],[0,0,2,0,3,0]], [7,"7",[3,2,0,0,0,1],[3,2,0,0,0,1]],
  [4,"7",[0,2,0,1,0,0],[0,2,0,1,0,0]],      [2,"7",[null,null,0,2,1,2],[0,0,0,2,1,3]], [11,"7",[null,2,1,2,0,2],[0,2,1,3,0,4]],
  [0,"maj7",[null,3,2,0,0,0],[0,3,2,0,0,0]],[9,"maj7",[null,0,2,1,2,0],[0,0,2,1,3,0]],[2,"maj7",[null,null,0,2,2,2],[0,0,0,1,1,1]],
  [5,"maj7",[null,null,3,2,1,0],[0,0,3,2,1,0]],[7,"maj7",[3,2,0,0,0,2],[3,2,0,0,0,1]],[4,"maj7",[0,2,1,1,0,0],[0,3,1,2,0,0]],
  [9,"m7",[null,0,2,0,1,0],[0,0,2,0,1,0]],  [4,"m7",[0,2,0,0,0,0],[0,2,0,0,0,0]], [2,"m7",[null,null,0,2,1,1],[0,0,0,2,1,1]],
  [9,"sus2",[null,0,2,2,0,0],[0,0,1,2,0,0]],[2,"sus2",[null,null,0,2,3,0],[0,0,0,1,3,0]],
  [9,"sus4",[null,0,2,2,3,0],[0,0,1,2,3,0]],[2,"sus4",[null,null,0,2,3,3],[0,0,0,1,3,4]],[4,"sus4",[0,2,2,2,0,0],[0,2,3,4,0,0]],
  [0,"add9",[null,3,2,0,3,0],[0,2,1,0,3,0]],
  [4,"5",[0,2,2,null,null,null],[0,1,2,0,0,0]],[9,"5",[null,0,2,2,null,null],[0,0,1,2,0,0]],[2,"5",[null,null,0,2,3,null],[0,0,0,1,3,0]],
];

/* ---------- chords tab ---------- */
const CT = Object.fromEntries(CHORD_TYPES.map(t=>[t.id,t]));
const IVNAME = {1:"minor 2nd",2:"major 2nd",3:"minor 3rd",4:"major 3rd",5:"perfect 4th",6:"tritone",7:"perfect 5th",8:"minor 6th",9:"major 6th",10:"minor 7th",11:"major 7th"};
const CH_GROUPS = [["Basic",["maj","min","5"]],["Sevenths",["7","maj7","m7"]],["Colour",["sus2","sus4","add9","6","m6","9"]],["Tension",["dim","m7b5","dim7","aug"]]];
const ch = { root: store.get("chRoot",0), type: store.get("chType","maj"), vi:0, labels: store.get("chLabels","int"), all: store.get("chAll",true), flat: store.get("chFlat",{}) };
function chRootSpell(pc){
  if(isNat(pc)) return {letter:LETTERS.indexOf(SHARP[pc]), acc:0};
  const useFlat = ch.flat[pc]!==undefined ? ch.flat[pc] : PARENT[pc][1]===-1;
  return useFlat ? {letter:LETTERS.indexOf(FLAT[pc][0]), acc:-1} : {letter:LETTERS.indexOf(SHARP[pc][0]), acc:1};
}
function chordSpell(rootPc, type){
  const T=CT[type], r=chRootSpell(rootPc);
  return T.ints.map((iv,k)=>{ const letter=(r.letter+T.degs[k]-1)%7, pc=mod(rootPc+iv,12); return {letter, pc, acc:mod(pc-NATPC[letter]+6,12)-6, lab:T.lab[k], iv}; });
}
const chName = (pc,type)=>{ const r=chRootSpell(pc); return LETTERS[r.letter]+accStr(r.acc)+CT[type].sym; };
function voicings(rootPc, type){
  const out=[], seen=new Set();
  OPEN_SHAPES.forEach(([r,t,f,fg])=>{ if(r===rootPc && t===type){ out.push({n:"Open chord", frets:f, fg, open:true}); seen.add(f.join()); } });
  (MOVABLE[type]||[]).forEach(sh=>{
    const rf=mod(rootPc-OPEN[sh.root],12); const minOff=Math.min(...sh.off.filter(x=>x!==null));
    let R = rf+minOff<0 ? rf+12 : rf;
    if(R===0 && sh.fg.some((f,i)=>f===1 && sh.off[i]===0)) R=12; // a barre needs a fret to press: use the octave
    const frets=sh.off.map(o=>o===null?null:R+o);
    if(Math.max(...frets.filter(x=>x!==null))>FRETS) return;
    const key=frets.join(); if(seen.has(key)) return; seen.add(key);
    out.push({n:sh.n+` (root fret ${R} on string ${sh.root})`, frets, fg:sh.fg.map((f,i)=>frets[i]===0?0:f), open:false});
  });
  return out;
}
function voicingMidis(v){ return v.frets.map((f,i)=>f===null?null:OPEN[6-i]+f).filter(x=>x!==null); }
function strumV(v, when=0, gap=0.028, vol=0.38){ ctx(); voicingMidis(v).forEach((m,k)=>play(m, when+k*gap, vol)); }
function arpV(v){ ctx(); const ms=voicingMidis(v); ms.forEach((m,k)=>play(m, k*0.22, 0.5)); }

function chordBox(v, opts={}){
  const W=116, H=opts.title?156:140, x0=22, gx=16, y0=34, gy=21;
  const fretted=v.frets.filter(f=>f!==null && f>0);
  const mx=fretted.length? Math.max(...fretted):0, mn=fretted.length? Math.min(...fretted):0;
  const base = mx<=4 ? 1 : mn;
  const svg=el("svg",{viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:"img","aria-label":opts.aria||"Chord diagram"});
  for(let i=0;i<6;i++) el("line",{x1:x0+i*gx,x2:x0+i*gx,y1:y0,y2:y0+5*gy,stroke:"var(--muted)","stroke-width":1},svg);
  for(let k=0;k<=5;k++) el("line",{x1:x0,x2:x0+5*gx,y1:y0+k*gy,y2:y0+k*gy,stroke:"var(--muted)","stroke-width":k===0&&base===1?4:1},svg);
  if(base>1){ const t=el("text",{x:x0-6,y:y0+gy/2+4,"text-anchor":"end","font-size":10,"font-weight":700,fill:"var(--ink)","font-family":"var(--mono)"},svg); t.textContent=base+"fr"; }
  // barres: same finger at the same fret on 2+ strings
  const byF={}; v.frets.forEach((f,i)=>{ const fg=v.fg[i]; if(f!==null && f>0 && fg>0){ const k=fg+":"+f; (byF[k]=byF[k]||[]).push(i); } });
  Object.entries(byF).forEach(([k,ix])=>{ if(ix.length<2) return; const f=+k.split(":")[1]; const y=y0+(f-base+0.5)*gy; el("rect",{x:x0+Math.min(...ix)*gx-6,y:y-6,width:(Math.max(...ix)-Math.min(...ix))*gx+12,height:12,rx:6,fill:"var(--ink)"},svg); });
  const rootPc = opts.rootPc;
  v.frets.forEach((f,i)=>{
    const x=x0+i*gx;
    if(f===null){ const t=el("text",{x,y:y0-8,"text-anchor":"middle","font-size":11,fill:"var(--muted)","font-family":"var(--mono)","font-weight":700},svg); t.textContent="×"; return; }
    const isRoot = rootPc!==undefined && mod(OPEN[6-i]+f,12)===rootPc;
    if(f===0){ el("circle",{cx:x,cy:y0-11,r:4.5,fill:"none",stroke:isRoot?"var(--accent)":"var(--ink)","stroke-width":1.6},svg); return; }
    const y=y0+(f-base+0.5)*gy;
    el("circle",{cx:x,cy:y,r:7,fill:isRoot?"var(--accent)":"var(--ink)"},svg);
    if(v.fg[i]){ const t=el("text",{x,y:y+3.5,"text-anchor":"middle","font-size":9.5,"font-weight":700,fill:isRoot?"var(--accent-ink)":"var(--surface)","font-family":"var(--mono)"},svg); t.textContent=v.fg[i]; }
  });
  if(opts.title){ const t=el("text",{x:W/2,y:H-6,"text-anchor":"middle","font-size":11,"font-weight":700,fill:"var(--ink)","font-family":"var(--body)"},svg); t.textContent=opts.title; }
  return svg;
}
function stackStaff(notes){
  // notes: [{letter,oct,acc}], written pitch, drawn as one chord
  const sorted=[...notes].sort((a,b)=>dia(a.letter,a.oct)-dia(b.letter,b.oct));
  const W=150, svg=el("svg",{viewBox:`0 0 ${W} 150`,width:W,height:150,role:"img","aria-label":"Chord on the staff"});
  const g=el("g",{transform:"translate(0 18)"},svg);
  for(let i=0;i<5;i++) el("line",{x1:2,x2:W-4,y1:STOP+i*GAP,y2:STOP+i*GAP,stroke:"currentColor","stroke-width":1},g);
  glyph(g,"gclef8",6,STOP+30);
  const x=92; let prevD=-99, shifted=false; let accCol=0;
  sorted.forEach((n,k)=>{
    const d=dia(n.letter,n.oct), p=d-DIA_E4, y=ny(d);
    shifted = (d-prevD===1 && !shifted); prevD=d;
    const xx = x + (shifted?11:0);
    for(let q=-2;q>=p;q-=2) el("line",{x1:x-5,x2:x+28,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g);
    for(let q=10;q<=p;q+=2) el("line",{x1:x-5,x2:x+28,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g);
    if(n.acc){ glyph(g, n.acc===1?"sharp":n.acc===-1?"flat":"natural", x-13-(accCol%3)*10, y); accCol++; }
    const hg=el("g",{style:n.root?"color:var(--accent)":""},g); glyph(hg,"whole",xx,y);
  });
  return svg;
}
function chordInKeys(rootPc, type){
  const res=[];
  const triadQ={maj:"maj",min:"min",dim:"dim",aug:"aug","5":"maj|min"}[type];
  const sevenQ={"7":"7",maj7:"maj7",m7:"m7",m7b5:"m7b5",dim7:"dim7"}[type];
  if(!triadQ && !sevenQ) return null;
  for(const scale of ["major","minor","harm"]) for(let k=0;k<12;k++){
    const info=scaleInfo(k,scale), chords=chordsOf(info), base=info.notes;
    chords.forEach((c,i)=>{
      if(c.notes[0].pc!==rootPc) return;
      let ok=false, rn=c.rn;
      if(triadQ) ok = triadQ.split("|").includes(c.q);
      else { const s=base[(i+6)%7]; const sv=mod(s.pc-c.notes[0].pc,12); const q7 = c.q==="maj"&&sv===11?"maj7": c.q==="maj"&&sv===10?"7": c.q==="min"&&sv===10?"m7": c.q==="dim"&&sv===10?"m7b5": c.q==="dim"&&sv===9?"dim7":null; ok = q7===sevenQ; rn = c.rn.replace("°","") + (q7==="maj7"?"maj7": q7==="m7b5"?"ø7": q7==="dim7"?"°7":"7"); }
      if(scale==="harm" && ok && type!=="aug" && type!=="dim7" && type!=="7" && !(c.i===4 && type==="maj")) ok=false;
      if(ok) res.push({rn, key:`${nname(info.notes[0])} ${scale==="harm"?"harmonic minor":scale}`, root:k, scale, i});
    });
  }
  return res;
}
function renderChordTab(){
  chipGroup("chRootChips", KEYNAMES.map((k,i)=>[i,k]), ch.root, v=>{ ch.root=v; ch.vi=0; store.set("chRoot",v); renderChordTab(); });
  const tbox=document.getElementById("chTypeGroups"); tbox.innerHTML="";
  CH_GROUPS.forEach(([gname,ids])=>{
    const wrap=document.createElement("div"); wrap.className="ctl";
    const l=document.createElement("span"); l.className="lbl"; l.textContent=gname; wrap.appendChild(l);
    const chips=document.createElement("div"); chips.className="chips";
    ids.forEach(id=>{ const b=document.createElement("button"); b.className="chip"; b.type="button"; b.textContent=chName(ch.root,id)||CT[id].name; b.title=CT[id].name; b.setAttribute("aria-pressed",String(ch.type===id)); b.onclick=()=>{ ch.type=id; ch.vi=0; store.set("chType",id); renderChordTab(); }; chips.appendChild(b); });
    wrap.appendChild(chips); tbox.appendChild(wrap);
  });
  const spellBox=document.getElementById("chSpell");
  if(!isNat(ch.root)){ spellBox.hidden=false; const r=chRootSpell(ch.root); chipGroup("chSpellChips", [[1,SHARP[ch.root]],[-1,FLAT[ch.root]]], r.acc, v=>{ ch.flat[ch.root]= v===-1; store.set("chFlat",ch.flat); renderChordTab(); }); }
  else spellBox.hidden=true;
  const T=CT[ch.type], tones=chordSpell(ch.root, ch.type), name=chName(ch.root, ch.type);
  document.getElementById("chName").textContent = name;
  document.getElementById("chFull").textContent = `${LETTERS[chRootSpell(ch.root).letter]+accStr(chRootSpell(ch.root).acc)} ${T.name.toLowerCase()}`;
  document.getElementById("chFeel").textContent = T.feel;
  const sorted=[...T.ints].map(x=>x%12).sort((a,b)=>a-b);
  const steps = sorted.slice(1).map((x,k)=>IVNAME[x-sorted[k]]);
  const facts=[
    ["Formula", T.lab.join(" – ")],
    ["Notes", tones.map(nname).join(" – ")],
    ["Sargam (from the chord's root)", T.ints.map(iv=>SAR[iv%12]).join(" – ")],
    ["Built from", ch.type==="add9"||ch.type==="9" ? `the ${ch.type==="9"?"dominant 7th":"major"} chord plus the 9th (the 2nd, an octave up)` : steps.map((s,k)=>`${s} (${T.lab[k]} to ${T.lab[k+1]})`).join(" + ")],
  ];
  const dl=document.getElementById("chFacts"); dl.innerHTML="";
  facts.forEach(([k,v])=>{ const dt=document.createElement("dt"); dt.textContent=k; const dd=document.createElement("dd"); dd.textContent=v; dl.append(dt,dd); });
  // shapes
  const vs=voicings(ch.root, ch.type); if(ch.vi>=vs.length) ch.vi=0;
  const sb=document.getElementById("chShapes"); sb.innerHTML="";
  if(!vs.length){ sb.textContent="No common shape for this chord in this key within 17 frets; try another root."; }
  vs.forEach((v,i)=>{
    const b=document.createElement("button"); b.type="button"; b.className="shapebtn"; b.setAttribute("aria-pressed",String(i===ch.vi));
    b.appendChild(chordBox(v,{rootPc:ch.root, aria:`${name}, ${v.n}`}));
    const cap=document.createElement("span"); cap.className="cap"; cap.textContent=v.n; b.appendChild(cap);
    b.onclick=()=>{ ch.vi=i; strumV(v); renderChordTab(); };
    sb.appendChild(b);
  });
  // fretboard
  const v=vs[ch.vi]; const marks=[];
  const tonePcs=tones.map(t=>t.pc);
  const labFor=pc=>{ const t=tones.find(t=>t.pc===pc); return ch.labels==="int"? t.lab : nname(t); };
  if(ch.all) for(let s=1;s<=6;s++) for(let f=0;f<=FRETS;f++){ const pc=(OPEN[s]+f)%12; if(!tonePcs.includes(pc)) continue; if(v && v.frets[6-s]===f) continue; marks.push({s,f,label:labFor(pc),cls:pc===ch.root?"root":"note",small:true, pc: ex.rings? pc : null}); }
  if(v) v.frets.forEach((f,i)=>{ if(f===null) return; const s=6-i, pc=(OPEN[s]+f)%12; marks.push({s,f,label:labFor(pc),cls:pc===ch.root?"root":"note", badge: v.fg[i]||(f===0?0:null), pc: ex.rings? pc : null}); });
  drawMarks(document.getElementById("boardCh"), marks);
  chipGroup("chLabelChips", [["int","Intervals"],["name","Notes"]], ch.labels, v2=>{ ch.labels=v2; store.set("chLabels",v2); renderChordTab(); });
  document.getElementById("chVoiceInfo").textContent = v ? `${v.n}. Strings from low to high: ${v.frets.map(f=>f===null?"×":f).join(" ")} · fingers ${v.fg.map((f,i)=>v.frets[i]===null?"×":f).join(" ")}. Big dots = this shape (badge = finger, 0 = open); small dots = the same chord tones elsewhere on the neck.` : "";
  // staff
  const sbx=document.getElementById("chStaff"); sbx.innerHTML="";
  if(v){
    const notes=voicingMidis(v).map(m=>{ const t=tones.find(t=>t.pc===m%12); const oct=Math.floor((m+12-t.acc)/12)-1; return {letter:t.letter, oct, acc:t.acc, root:t.pc===ch.root}; });
    sbx.appendChild(stackStaff(notes));
    document.getElementById("chStaffNote").textContent = `This shape written on the staff, low to high: ${voicingMidis(v).map(m=>{ const t=tones.find(t=>t.pc===m%12); return nname(t)+(Math.floor((m+12-t.acc)/12)-1); }).join(" ")} (written an octave above the sound). Notes stacked in one column are played together.`;
  }
  // keys
  const kb=document.getElementById("chKeys"); kb.innerHTML="";
  const ks=chordInKeys(ch.root, ch.type);
  if(!ks) kb.innerHTML=`<p class="hint">${name} is a colour chord: it decorates the plain major or minor chord on the same root, so use it wherever ${chName(ch.root, ["min","m6","m7","m7b5","dim","dim7"].includes(ch.type)?"min":"maj")} fits in a key.</p>`;
  else if(!ks.length) kb.innerHTML=`<p class="hint">${name} is not one of the seven basic chords of any major or natural-minor key. It appears as a borrowed or passing chord, often in harmonic minor (for example the V7 or vii°7).</p>`;
  else ks.forEach(k=>{ const b=document.createElement("button"); b.type="button"; b.className="chord "+(k.scale==="major"?"maj":"min"); b.innerHTML=`<span class="rn">${k.rn}</span><span class="cn" style="font-size:13px">${k.key}</span>`; b.title="Open this key in the Scale explorer";
    b.onclick=()=>{ ex.root=k.root; ex.scale=k.scale; ex.chord= ["maj","min","dim","aug","5"].includes(ch.type)? k.i : k.i; ex.changed=null; ex.step=-1; store.set("root",k.root); store.set("scale",k.scale); show("explorer"); showPanel("chords"); renderEx(); };
    kb.appendChild(b); });
  document.getElementById("chAllTones").checked=ch.all;
}
document.getElementById("chStrum").onclick=()=>{ const vs=voicings(ch.root,ch.type); if(vs[ch.vi]) strumV(vs[ch.vi]); };
document.getElementById("chArp").onclick=()=>{ const vs=voicings(ch.root,ch.type); if(vs[ch.vi]) arpV(vs[ch.vi]); };
document.getElementById("chAllTones").onchange=e=>{ ch.all=e.target.checked; store.set("chAll",ch.all); renderChordTab(); };
buildBoard(document.getElementById("boardCh"), (s,f)=>{ play(OPEN[s]+f); flash(document.getElementById("boardCh"),s,f); });

/* ---------- chord drills ---------- */
const QUALSETS = { mm:["maj","min"], mm7:["maj","min","7","maj7","m7"], all:["maj","min","7","maj7","m7","dim","aug","sus2","sus4"] };
const PAIRS = [["G","C",[7,"maj"],[0,"maj"]],["C","D",[0,"maj"],[2,"maj"]],["D","A",[2,"maj"],[9,"maj"]],["A","E",[9,"maj"],[4,"maj"]],["E","D",[4,"maj"],[2,"maj"]],["G","D",[7,"maj"],[2,"maj"]],["Em","C",[4,"min"],[0,"maj"]],["Am","Dm",[9,"min"],[2,"min"]],["C","Am",[0,"maj"],[9,"min"]],["D","Em",[2,"maj"],[4,"min"]],["G","Em",[7,"maj"],[4,"min"]],["E","Am",[4,"maj"],[9,"min"]]];
dr.cqual = store.get("cqual","mm"); dr.pair = store.get("pair",0); dr.cq=null;
const cTimer = {t:null, end:0, count:0, on:false};
function pickVoicing(r,t,preferOpen=true){ const vs=voicings(r,t); const o=vs.filter(v=>v.open); return (preferOpen && o.length)? o[rnd(o.length)] : vs[rnd(vs.length)]; }
function voicingMarks(v, rootPc, cls){ const out=[]; v.frets.forEach((f,i)=>{ if(f===null) return; const s=6-i, pc=(OPEN[s]+f)%12; out.push({s,f,cls: cls || (pc===rootPc?"root":"note"), label:(isNat(pc)?SHARP:FLAT)[pc], badge:v.fg[i]||(f===0?0:null)}); }); return out; }
function optButtons(opts, onPick, extra){
  const pad=document.getElementById("optPad"); pad.innerHTML="";
  opts.forEach(o=>{ const b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=o.label; b.onclick=()=>onPick(o,b); pad.appendChild(b); });
  if(extra){ const b=document.createElement("button"); b.type="button"; b.className="chip ghostchip"; b.textContent=extra.label; b.onclick=extra.fn; pad.appendChild(b); }
}
function chordQ(){
  const box=document.getElementById("chordDrillBox"); box.innerHTML="";
  document.getElementById("optPad").hidden = !["cEar","cShape"].includes(dr.mode);
  document.getElementById("changeBox").hidden = dr.mode!=="cChange";
  if(dr.mode!=="cChange") stopChange(false);
  drawMarks(boardDr, []);
  if(dr.mode==="cEar"){
    const set=QUALSETS[dr.cqual], t=set[rnd(set.length)], r=rnd(12), v=pickVoicing(r,t,false);
    dr.cq={t,r,v};
    document.getElementById("prompt").innerHTML = `Listen: what <b>kind</b> of chord is this?`;
    document.getElementById("drillHint").textContent = "Major sounds bright, minor sad, 7th restless, maj7 dreamy, m7 mellow, diminished tense, augmented eerie, sus open and unresolved.";
    strumV(v, 0.05);
    optButtons(set.map(id=>({id,label:CT[id].name})), (o,b)=>{
      if(dr.locked) return;
      if(o.id===t){ dr.locked=true; score(true); setFb(`Yes: ${chName(r,t)} (${CT[t].name.toLowerCase()}).`,"ok"); drawMarks(boardDr, voicingMarks(v,r)); box.innerHTML=""; box.appendChild(chordBox(v,{rootPc:r,title:chName(r,t)})); setTimeout(newQ,1600); }
      else { score(false); b.disabled=true; setFb(`Not ${CT[o.id].name.toLowerCase()}. Listen again.`,"no"); strumV(v); }
    }, {label:"▶ Hear again", fn:()=>strumV(v)});
  } else if(dr.mode==="cShape"){
    const useOpen=Math.random()<0.6;
    let r,t,v;
    if(useOpen){ const o=OPEN_SHAPES[rnd(OPEN_SHAPES.length)]; r=o[0]; t=o[1]; v={n:"Open chord",frets:o[2],fg:o[3],open:true}; }
    else { const ts=["maj","min","7","m7"]; t=ts[rnd(4)]; r=rnd(12); const vs=voicings(r,t).filter(x=>!x.open && Math.max(...x.frets.filter(f=>f!==null))<=12); if(!vs.length) return chordQ(); v=vs[rnd(vs.length)]; }
    dr.cq={t,r,v};
    box.appendChild(chordBox(v,{aria:"Chord shape to name"}));
    document.getElementById("prompt").innerHTML = `Name this <b>chord shape</b>`;
    document.getElementById("drillHint").textContent = "Find the lowest played string: that note is usually the root. The 3rd decides major or minor. Barre shapes: the fret number at the left tells you where the shape sits.";
    const right=chName(r,t), opts=new Set([right]);
    const altT=["maj","min","7","m7","maj7","sus4","sus2"];
    while(opts.size<4){ const k=rnd(3); const nm = k===0? chName(r, altT[rnd(altT.length)]) : k===1? chName(mod(r+[2,5,7,10][rnd(4)],12), t) : chName(mod(r+[3,9][rnd(2)],12), altT[rnd(3)]); opts.add(nm); }
    const list=[...opts].sort(()=>Math.random()-0.5).map(n=>({id:n,label:n}));
    optButtons(list, (o,b)=>{
      if(dr.locked) return;
      if(o.id===right){ dr.locked=true; score(true); strumV(v); setFb(`Yes: ${right} (${v.n}).`,"ok"); drawMarks(boardDr, voicingMarks(v,r)); setTimeout(newQ,1600); }
      else { score(false); b.disabled=true; setFb(`Not ${o.id}. Check the bass note and the 3rd.`,"no"); }
    });
  } else if(dr.mode==="cBuild"){
    const set=QUALSETS[dr.cqual], t=set[rnd(set.length)], r=rnd(12);
    const tones=chordSpell(r,t);
    dr.cq={t,r,tones,found:new Set(),marks:[]};
    document.getElementById("prompt").innerHTML = `Tap every note of <b>${chName(r,t)}</b> on the fretboard`;
    document.getElementById("drillHint").textContent = `Any string, any octave. You need ${tones.length} different notes. Formula: ${CT[t].lab.join(" ")}.`;
  } else if(dr.mode==="cChange"){
    renderChangeBox();
  }
  dr.start=performance.now();
}
function buildClick(s,f){
  const q=dr.cq; if(!q || dr.locked) return;
  const pc=(OPEN[s]+f)%12, t=q.tones.find(x=>x.pc===pc);
  if(t){ if(!q.found.has(pc)){ q.found.add(pc); } q.marks.push({s,f,cls:pc===q.r?"root":"good",label:nname(t)});
    drawMarks(boardDr,q.marks);
    if(q.found.size===q.tones.length){ dr.locked=true; score(true); setFb(`Done: ${chName(q.r,q.t)} = ${q.tones.map(nname).join(" – ")} (${CT[q.t].lab.join(" ")}).`,"ok"); const v=pickVoicing(q.r,q.t); if(v) strumV(v,0.2); setTimeout(newQ,2000); }
    else setFb(`${nname(t)} is the ${t.lab==="R"?"root":t.lab}. ${q.tones.length-q.found.size} more to find.`,"ok");
  } else { score(false); q.marks.push({s,f,cls:"bad",small:true,label:(isNat(pc)?SHARP:FLAT)[pc]}); drawMarks(boardDr,q.marks); setFb(`${(isNat(pc)?SHARP:FLAT)[pc]} is not in ${chName(q.r,q.t)}. Formula: ${CT[q.t].lab.join(" ")}.`,"no"); }
}
function renderChangeBox(){
  const p=PAIRS[dr.pair]; const a=pickVoicing(p[2][0],p[2][1]), b=pickVoicing(p[3][0],p[3][1]);
  const box=document.getElementById("chordDrillBox"); box.innerHTML="";
  box.appendChild(chordBox(a,{rootPc:p[2][0],title:p[0]})); box.appendChild(chordBox(b,{rootPc:p[3][0],title:p[1]}));
  document.getElementById("prompt").innerHTML = `One-minute changes: <b>${p[0]} ↔ ${p[1]}</b>`;
  document.getElementById("drillHint").textContent = "Strum each chord once, then switch. Tap 'Changed' (or press the space bar) after each clean switch. Daily, this is the fastest way to smooth chord changes.";
  const best=store.get("chg-"+p[0]+"-"+p[1],0);
  document.getElementById("chgBest").textContent = best ? `Best: ${best} changes` : "No score yet";
  document.getElementById("chgCount").textContent = cTimer.on? cTimer.count : "0";
  document.getElementById("chgTime").textContent = cTimer.on? Math.ceil((cTimer.end-performance.now())/1000)+" s" : "60 s";
}
function startChange(){
  stopChange(false); cTimer.on=true; cTimer.count=0; cTimer.end=performance.now()+60000;
  document.getElementById("chgStart").textContent="Restart"; document.getElementById("chgTap").disabled=false;
  const tickC=()=>{ if(!cTimer.on) return; const left=cTimer.end-performance.now(); document.getElementById("chgTime").textContent=Math.max(0,Math.ceil(left/1000))+" s"; if(left<=0){ stopChange(true); return; } cTimer.t=setTimeout(tickC,200); };
  tickC(); document.getElementById("chgCount").textContent="0"; setFb("Go! Strum, switch, tap.","");
}
function stopChange(finished){
  if(cTimer.t) clearTimeout(cTimer.t); const wasOn=cTimer.on; cTimer.on=false;
  const tap=document.getElementById("chgTap"); if(tap) tap.disabled=true;
  const st=document.getElementById("chgStart"); if(st) st.textContent="▶ Start 60 s";
  if(finished && wasOn){ const p=PAIRS[dr.pair], key="chg-"+p[0]+"-"+p[1], best=store.get(key,0);
    if(cTimer.count>best) store.set(key,cTimer.count);
    setFb(`Time! ${cTimer.count} changes between ${p[0]} and ${p[1]}${cTimer.count>best?" — a new best":""}. Aim for 30+, then 60.`, "ok");
    document.getElementById("chgBest").textContent=`Best: ${Math.max(best,cTimer.count)} changes`; document.getElementById("chgTime").textContent="0 s"; }
}
document.getElementById("chgStart").onclick=startChange;
document.getElementById("chgTap").onclick=()=>{ if(!cTimer.on) return; cTimer.count++; document.getElementById("chgCount").textContent=cTimer.count; };
document.addEventListener("keydown",e=>{ if(e.code==="Space" && dr.mode==="cChange" && cTimer.on && !document.getElementById("view-drills").hidden){ e.preventDefault(); cTimer.count++; document.getElementById("chgCount").textContent=cTimer.count; } });


/* ---------- guide (textbook) ---------- */
const guide = { built:false, index:[] };
function parseNote(tok){ const m=/^([A-G])([#b]?)(\d)$/.exec(tok); if(!m) return null; return {letter:LETTERS.indexOf(m[1]), acc: m[2]==="#"?1: m[2]==="b"?-1:0, oct:+m[3]}; }
function figCaption(wrap, text){ const c=document.createElement("div"); c.className="figcap"; c.textContent=text; wrap.appendChild(c); }
function renderFigure(el0){
  const kind=el0.dataset.fig; el0.innerHTML="";
  const C=scaleInfo(0,"major");
  try{
  if(kind==="staff"){
    const toks=el0.dataset.notes.split(/\s+/), subs=(el0.dataset.sub||"").split(/\s+/);
    const notes=toks.map((t,i)=>{ const n=parseNote(t); return {...n, label: el0.dataset.labels? LETTERS[n.letter]+accStr(n.acc)+n.oct : "", sub: subs[i]||"", onClick:()=>{ const nat=NATPC[n.letter]+n.acc+12*(n.oct+1)-12; play(nat); } }; });
    el0.appendChild(staffRun(notes, C, {rhythm:"w", free:true, where:!!el0.dataset.sub, capLabel: el0.dataset.labels?"written":""}));
  } else if(kind==="keysigs"){
    const row=document.createElement("div"); row.className="figrow";
    [[7,"G"],[2,"D"],[9,"A"],[4,"E"],[11,"B"],[5,"F"],[10,"B♭"],[3,"E♭"],[8,"A♭"],[1,"D♭"],[6,"G♭"]].forEach(([pc])=>{
      const info=scaleInfo(pc,"major"); const w=document.createElement("div"); w.className="figitem";
      w.appendChild(staffRun([], info, {free:true})); figCaption(w, `${nname(info.pmaj[0])} major / ${nname(info.pmaj[5])} minor · ${info.sigCount}${info.flats?"♭":"♯"}`); row.appendChild(w); });
    el0.appendChild(row);
  } else if(kind==="rhythm"){
    const row=document.createElement("div"); row.className="figrow";
    [["w",1,"Whole: 4 beats"],["h",2,"Half: 2 beats each"],["q",4,"Quarter: 1 beat each"],["e",8,"Eighth: ½ beat each"]].forEach(([r,n,cap])=>{
      const w=document.createElement("div"); w.className="figitem";
      w.appendChild(staffRun(Array.from({length:n},()=>({letter:6,oct:4,acc:0})), C, {rhythm:r, counts:true, timesig:true}));
      figCaption(w,cap); row.appendChild(w); });
    el0.appendChild(row);
  } else if(kind==="chords"){
    const row=document.createElement("div"); row.className="figrow";
    el0.dataset.list.split(/\s+/).forEach(tok=>{ const [r,t]=tok.split(":"); const v=voicings(+r,t)[0]; if(!v) return;
      const b=document.createElement("button"); b.type="button"; b.className="shapebtn"; b.appendChild(chordBox(v,{rootPc:+r,title:chName(+r,t)})); b.onclick=()=>strumV(v); row.appendChild(b); });
    el0.appendChild(row); figCaption(el0,"Tap a diagram to hear it. Orange dots are the root.");
  } else if(kind==="scale"){
    const info=scaleInfo(+el0.dataset.root, el0.dataset.scale), win=positions(info.parent)[+el0.dataset.pos];
    const seq=fingerSeq(info, win);
    const svg=el("svg",{viewBox:"0 0 1060 222",role:"img","aria-label":"Scale position"}); const wrap=document.createElement("div"); wrap.className="boardwrap"; wrap.appendChild(svg); el0.appendChild(wrap);
    buildBoard(svg,(s,f)=>play(OPEN[s]+f));
    drawMarks(svg, seq.map(x=>({s:x.s,f:x.f,label:nname(info.notes[x.idx]),cls:x.idx===0?"root":"note",badge:x.finger,pc: ex.rings? x.midi%12 : null})));
    figCaption(el0, `${nname(info.notes[0])} ${info.sc.name.split(" (")[0].toLowerCase()}, ${win.shape} shape (frets ${win.a}–${win.b}). Badges are finger numbers. Tap a note to hear it.`);
  } else if(kind==="naturals"){
    const svg=el("svg",{viewBox:"0 0 1060 222",role:"img","aria-label":"Natural notes on the fretboard"}); const wrap=document.createElement("div"); wrap.className="boardwrap"; wrap.appendChild(svg); el0.appendChild(wrap);
    buildBoard(svg,(s,f)=>play(OPEN[s]+f));
    const marks=[]; for(let s=1;s<=6;s++) for(let f=0;f<=12;f++){ const pc=(OPEN[s]+f)%12; if(isNat(pc)) marks.push({s,f,label:SHARP[pc],cls:pc===0?"root":"note",pc: ex.rings? pc : null}); }
    drawMarks(svg, marks); figCaption(el0,"Natural notes, frets 0–12 (C in orange). E–F and B–C sit on neighbouring frets.");
  } else if(kind==="score"){ figScore(el0);
  } else if(kind==="rgrid"){ figRgrid(el0);
  } else if(kind==="posmap"){ figPosmap(el0);
  } else if(kind==="multipos"){ figMultipos(el0);
  } else if(kind==="triads"){ figTriads(el0);
  } else if(kind==="drone"){ figDrone(el0);
  } else if(kind==="planner"){ figPlanner(el0);
  } else if(kind==="circle"){
    const svg=el("svg",{viewBox:"0 0 280 280",role:"img","aria-label":"Circle of fifths"}); svg.style.maxWidth="300px"; svg.style.width="100%"; el0.appendChild(svg);
    drawMiniCircle(scaleInfo(0,"major"), svg); figCaption(el0,"Outer ring: major keys. Inner ring: relative minors. Tapping a key sets the Scale explorer's key.");
  }
  }catch(e){ console.error(e); el0.textContent=""; }
}
function buildGuide(){
  if(guide.built) return; guide.built=true;
  const body=document.getElementById("gbody");
  body.querySelectorAll("table.gt").forEach(t=>{ const w=document.createElement("div"); w.className="gtw"; t.parentNode.insertBefore(w,t); w.appendChild(t); });
  body.querySelectorAll(".gpart").forEach(p=>{ const l=document.createElement("div"); l.className="gpartlab"; l.textContent=p.dataset.part; p.insertBefore(l,p.firstChild); });
  body.querySelectorAll(".gfig").forEach(renderFigure);
  // contents
  const toc=document.getElementById("gtoc"); toc.innerHTML="";
  const chs=[...body.querySelectorAll(".gch")];
  body.querySelectorAll(".gpart").forEach(p=>{
    const pl=document.createElement("div"); pl.className="tpart"; pl.textContent=p.dataset.part; toc.appendChild(pl);
    p.querySelectorAll(".gch").forEach(c=>{
      const a=document.createElement("a"); a.href="#"+c.id; a.className="tch"; a.dataset.id=c.id; a.textContent=c.querySelector("h2").textContent;
      a.onclick=e=>{ e.preventDefault(); goGuide(c.id); }; toc.appendChild(a);
      const sub=document.createElement("div"); sub.className="tsubs"; sub.dataset.for=c.id;
      c.querySelectorAll("h3[id]").forEach(h=>{ const s=document.createElement("a"); s.href="#"+h.id; s.className="tsub"; s.textContent=h.textContent; s.onclick=e=>{ e.preventDefault(); goGuide(h.id); }; sub.appendChild(s); });
      toc.appendChild(sub);
    });
  });
  // next-chapter links
  chs.forEach((c,i)=>{ const n=chs[i+1]; if(!n) return; const a=document.createElement("a"); a.href="#"+n.id; a.className="gnext"; a.textContent="Next: "+n.querySelector("h2").textContent+" →"; a.onclick=e=>{ e.preventDefault(); goGuide(n.id); }; c.appendChild(a); });
  // search index: one entry per subsection, chapter lead, and glossary term
  chs.forEach(c=>{
    const chTitle=c.querySelector("h2").textContent;
    const lead=c.querySelector(".lead"); if(lead) guide.index.push({id:c.id, title:chTitle, sec:"", text:lead.textContent});
    c.querySelectorAll("h3[id]").forEach(h=>{ let t="", n=h.nextElementSibling; while(n && n.tagName!=="H3" && !n.classList.contains("gnext")){ t+=" "+n.textContent; n=n.nextElementSibling; } guide.index.push({id:h.id, title:chTitle, sec:h.textContent, text:t}); });
    c.querySelectorAll("dl.gloss dt").forEach((dt,k)=>{ dt.id = dt.id || ("gl-"+k); guide.index.push({id:dt.id, title:"Glossary", sec:dt.textContent, text:dt.textContent+" "+(dt.nextElementSibling? dt.nextElementSibling.textContent:"")}); });
  });
  // try-it buttons
  body.querySelectorAll(".tryit").forEach(b=>b.onclick=()=>tryIt(b.dataset));
  // current chapter tracking
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver(ents=>{ ents.forEach(en=>{ if(en.isIntersecting){ markToc(en.target.id); store.set("gLast", en.target.id); } }); }, {rootMargin:"0px 0px -70% 0px"});
    chs.forEach(c=>io.observe(c));
  }
  const last=store.get("gLast",null), cont=document.getElementById("gContinue");
  if(last && document.getElementById(last) && last!==chs[0].id){ cont.hidden=false; cont.querySelector("button").textContent="Continue reading: "+document.getElementById(last).querySelector("h2").textContent; cont.querySelector("button").onclick=()=>{ goGuide(last); cont.hidden=true; }; }
  if(window.matchMedia && window.matchMedia("(max-width: 860px)").matches) document.getElementById("gtocWrap").open=false;
  markToc(chs[0].id);
  ttsSetup();
}
function markToc(id){
  document.querySelectorAll("#gtoc .tch").forEach(a=>a.classList.toggle("on", a.dataset.id===id));
  document.querySelectorAll("#gtoc .tsubs").forEach(s=>s.hidden = s.dataset.for!==id);
}
function goGuide(id){
  const t=document.getElementById(id); if(!t) return;
  const ch=t.closest(".gch"); if(ch) markToc(ch.id);
  try{ t.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth", block:"start"}); }catch(e){ t.scrollIntoView(); }
  t.classList.remove("gflash"); void t.offsetWidth; t.classList.add("gflash");
  if(window.matchMedia && window.matchMedia("(max-width: 860px)").matches) document.getElementById("gtocWrap").open=false;
}
function esc(s){ return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function guideSearch(q){
  const box=document.getElementById("gres"); q=q.trim();
  if(q.length<2){ box.hidden=true; box.innerHTML=""; return; }
  const words=q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits=guide.index.map(e=>{ const hay=(e.sec+" "+e.text).toLowerCase(); if(!words.every(w=>hay.includes(w))) return null;
    const score=(e.sec.toLowerCase().includes(words[0])?10:0)+(e.title==="Glossary"?3:0)+words.reduce((a,w)=>a+(hay.split(w).length-1),0); return {e,score}; }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,30);
  box.hidden=false;
  if(!hits.length){ box.innerHTML=`<p class="hint" style="padding:6px 8px">No matches for "${esc(q)}". Try a shorter word.</p>`; return; }
  const re=new RegExp("("+words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","gi");
  box.innerHTML=""; const cnt=document.createElement("p"); cnt.className="hint"; cnt.style.padding="2px 8px"; cnt.textContent=`${hits.length} result${hits.length>1?"s":""}`; box.appendChild(cnt);
  hits.forEach(({e})=>{
    const t=e.text.replace(/\s+/g," "); const i=t.toLowerCase().indexOf(words[0]); const snip=(i>40?"…":"")+t.slice(Math.max(0,i-40), i+110)+"…";
    const b=document.createElement("button"); b.type="button";
    b.innerHTML=`<span class="t">${esc(e.sec||e.title)}</span><span class="s">${esc(e.sec? e.title : "")}</span><span class="x">${esc(snip).replace(re,"<mark>$1</mark>")}</span>`;
    b.onclick=()=>goGuide(e.id); box.appendChild(b);
  });
}
let gTimer=null;
document.getElementById("gq").addEventListener("input",e=>{ clearTimeout(gTimer); const v=e.target.value; gTimer=setTimeout(()=>guideSearch(v),150); });
function tryIt(d){
  if(d.go==="explorer"){
    if(d.root!==undefined){ ex.root=+d.root; store.set("root",ex.root); }
    if(d.scale){ ex.scale=d.scale; store.set("scale",ex.scale); }
    if(d.pos!==undefined){ ex.pos = d.pos==="all" ? "all" : +d.pos; store.set("pos",ex.pos); }
    if(d.labels){ ex.labels=d.labels; store.set("labels",ex.labels); }
    ex.chord=null; ex.changed=null; ex.step=-1;
    if(d.panel==="finger" && ex.overlay==="none"){ ex.overlay="order"; store.set("overlay","order"); if(ex.pos==="all"){ ex.pos=0; } }
    show("explorer"); if(d.panel) showPanel(d.panel); renderEx();
  } else if(d.go==="drills"){
    if(d.drill){ dr.mode=d.drill; dr.quiz=null; }
    show("drills"); renderDrillCtl(); newQ();
  } else show(d.go);
  try{ window.scrollTo({top:0, behavior:"auto"}); }catch(e){ window.scrollTo(0,0); }
}



/* =================== NOTATION ENGINE for guide examples ===================
   Spec tokens (space separated):
     note    dur[.|..]:PITCH[mods]   dur = w h q e s ; PITCH = C4, F#4, Bb3, Fn4 (n = natural sign) ; r = rest
     mods    ~ tie to next   ' staccato   > accent   - tenuto   ^ fermata   t trill   @N numbered callout   * colour
     g:PITCH grace note before the next note
     ( )     slur start (before a note) / end (after a note)
     {3 ... } triplet group
     !text   dynamic or word under the next note (e.g. !p !mf !cresc.)
     | || |. |: :|   barlines ; [1 [2 first/second ending (from the next note to the next barline)
*/
const SDUR={w:4,h:2,q:1,e:0.5,s:0.25};
function parseScore(src){
  const toks=src.trim().split(/\s+/), ev=[]; let trip=null, slurNext=false, dyn=null, volta=null, grace=null;
  for(const t of toks){
    if(t==="{3"){ trip={id:Symbol(), n:0}; continue; }
    if(t==="}"){ trip=null; continue; }
    if(t==="("){ slurNext=true; continue; }
    if(t===")"){ for(let k=ev.length-1;k>=0;k--) if(ev[k].type==="n"){ ev[k].slurEnd=true; break; } continue; }
    if(t.startsWith("!")){ dyn=t.slice(1); continue; }
    if(/^\[\d$/.test(t)){ volta=t.slice(1); continue; }
    if(["|","||","|.","|:",":|",":|:"].includes(t)){ ev.push({type:"bar", kind:t}); continue; }
    let m=/^g:([A-G])([#bn]?)(\d)$/.exec(t); if(m){ grace={letter:LETTERS.indexOf(m[1]), accTok:m[2], oct:+m[3]}; continue; }
    m=/^(w|h|q|e|s)(\.{0,2}):(r|[A-G][#bn]?\d)(.*)$/.exec(t); if(!m) continue;
    const dots=m[2].length, base=SDUR[m[1]], beats=base*(dots===1?1.5:dots===2?1.75:1)*(trip?2/3:1);
    const e={type:"n", dur:m[1], dots, beats, rest:m[3]==="r", mods:m[4]||"", trip: trip? trip.id : null};
    if(!e.rest){ const pm=/^([A-G])([#bn]?)(\d)$/.exec(m[3]); e.letter=LETTERS.indexOf(pm[1]); e.accTok=pm[2]; e.oct=+pm[3]; }
    e.tie=e.mods.includes("~"); e.stacc=e.mods.includes("'"); e.accent=e.mods.includes(">"); e.ten=e.mods.includes("-"); e.ferm=e.mods.includes("^"); e.trill=/t/.test(e.mods.replace(/@\d+/,"")); e.star=e.mods.includes("*");
    const mk=/@(\d+)/.exec(e.mods); if(mk) e.mark=+mk[1];
    if(slurNext && !e.rest){ e.slurStart=true; slurNext=false; }
    if(dyn){ e.dyn=dyn; dyn=null; } if(volta){ e.volta=volta; volta=null; } if(grace){ e.grace=grace; grace=null; }
    ev.push(e);
  }
  return ev;
}
function timeInfo(time){
  if(time==="C") return {num:4, den:4, sym:"C"};
  if(time==="cut") return {num:2, den:2, sym:"cut"};
  const [a,b]=time.split("/").map(Number); return {num:a, den:b};
}
function bassClef(g){ el("path",{d:`M10 ${STOP+12} C 10 ${STOP+2}, 30 ${STOP-2}, 31 ${STOP+12} C 32 ${STOP+24}, 22 ${STOP+33}, 8 ${STOP+38}`, fill:"none", stroke:"currentColor", "stroke-width":3.2, "stroke-linecap":"round"},g); el("circle",{cx:11,cy:STOP+12,r:3.6,fill:"currentColor"},g); el("circle",{cx:36,cy:STOP+5,r:2.2,fill:"currentColor"},g); el("circle",{cx:36,cy:STOP+15,r:2.2,fill:"currentColor"},g); }
function scoreSVG(spec, opts={}){
  const ti=timeInfo(spec.time||"4/4"), keyPc=spec.key||0, info=scaleInfo(keyPc,"major");
  const ev = spec.events ? spec.events.map(e=>Object.assign({},e)) : parseScore(spec.notes);
  const unitQ=4/ti.den, barQ=ti.num*unitQ;
  const compound = ti.den===8 && ti.num%3===0 && ti.num>=6;
  const groups = spec.group ? spec.group.split("+").map(Number) : null;
  // ---- pitches as played (key signature + accidental memory per bar, carried by ties)
  let mem={}, prevTie=null;
  ev.forEach(e=>{
    if(e.type==="bar"){ mem={}; return; }
    if(e.type!=="n") return;
    if(e.rest){ prevTie=null; return; }
    const k=e.letter+":"+e.oct; let acc;
    if(prevTie && prevTie.letter===e.letter && prevTie.oct===e.oct) acc=prevTie.acc;
    else if(e.accTok) acc= e.accTok==="#"?1: e.accTok==="b"?-1:0;
    else if(k in mem) acc=mem[k];
    else acc=info.keysig[e.letter]||0;
    if(e.accTok) mem[k]= e.accTok==="#"?1: e.accTok==="b"?-1:0;
    e.acc=acc; e.showAcc = e.accTok? (e.accTok==="#"?1: e.accTok==="b"?-1:0) : null;
    e.midi = NATPC[e.letter]+acc+12*(e.oct+1);   // written pitch
    if(e.grace){ const g=e.grace; g.acc= g.accTok? (g.accTok==="#"?1:g.accTok==="b"?-1:0) : (info.keysig[g.letter]||0); g.midi=NATPC[g.letter]+g.acc+12*(g.oct+1); }
    prevTie = e.tie ? e : null;
  });
  // ---- positions in bar
  let pos= spec.pickup? barQ-(+spec.pickup) : 0, barNo=0; ev.forEach(e=>{ if(e.type==="bar"){ pos=0; barNo++; return; } if(e.type!=="n") return; e.pos=pos; e.bar=barNo; pos+=e.beats; });
  // ---- horizontal layout
  const sigW = info.sigCount*9, tsW = opts.hideTime? 0 : 22;
  let x = 44 + sigW + 8 + tsW + (opts.hideTime? 8 : 18);
  const xStart=x;
  ev.forEach(e=>{
    if(e.type==="bar"){ e.x = x - 6; x += e.kind==="|:"||e.kind===":|:"? 22 : e.kind===":|"? 16 : 10; return; }
    if(e.type==="sp"){ e.x=x; x+=e.w||70; return; }
    if(e.grace) x += 14;
    if(e.showAcc!==null && e.showAcc!==undefined) x += 10;
    e.x=x;
    const w = 16 + 30*Math.sqrt(e.beats) + (e.dots? 6:0);
    x += Math.max(e.dur==="s"? 20 : 24, w);
  });
  const width = x + 14;
  // ---- vertical positions and stems
  const CL=opts.clef||window.SCORE_CLEF||"treble", CO= CL==="bass"? 12 : 0;
  const P = e => dia(e.letter,e.oct)+CO-DIA_E4, Y = e => ny(dia(e.letter,e.oct)+CO);
  const notes = ev.filter(e=>e.type==="n");
  notes.forEach(e=>{ if(!e.rest){ e.p=P(e); e.y=Y(e); e.up = e.p<4; } });
  // ---- beams: eighths/sixteenths inside one beat window (or triplet / custom group), not across bars or rests
  const winOf = e=>{
    if(e.trip) return "t"+String(e.trip.description||"")+e.bar+"_"+notes.filter(n=>n.trip===e.trip)[0].pos;
    let w = compound? 1.5 : ti.den===2? 2 : 1;
    if(groups){ let acc=0; for(let g=0; g<groups.length; g++){ const len=groups[g]*unitQ; if(e.pos < acc+len-1e-9) return e.bar+"g"+g; acc+=len; } }
    return e.bar+"w"+Math.floor((e.pos+1e-9)/w);
  };
  const beamable = e => !e.rest && (e.dur==="e"||e.dur==="s") && !e.grace;
  const beams=[]; let cur=null;
  notes.forEach((e,i)=>{
    if(beamable(e)){ const w=winOf(e); if(cur && cur.w===w && cur.last===i-1){ cur.list.push(e); cur.last=i; } else { if(cur && cur.list.length>1) beams.push(cur.list); cur={w, list:[e], last:i}; } }
    else { if(cur && cur.list.length>1) beams.push(cur.list); cur=null; }
  });
  if(cur && cur.list.length>1) beams.push(cur.list);
  beams.forEach(b=>{ const avg=b.reduce((a,n)=>a+n.p,0)/b.length; const up=avg<4; b.forEach(n=>{ n.up=up; n.beam=b; }); });
  const stemX = e => e.up ? e.x+11.3 : e.x+0.6;
  beams.forEach(b=>{ const up=b[0].up; const yb = up ? Math.min(...b.map(n=>n.y))-34 : Math.max(...b.map(n=>n.y))+34; b.forEach(n=>n.stemEnd=yb); });
  notes.forEach(e=>{ if(!e.rest && e.dur!=="w" && e.stemEnd===undefined) e.stemEnd = e.up? e.y-34 : e.y+34; });
  // ---- vertical extent
  let minY=STOP-14, maxY=STOP+52;
  notes.forEach(e=>{ if(e.rest) return; minY=Math.min(minY, e.y-10, e.stemEnd!==undefined? e.stemEnd-6:1e9); maxY=Math.max(maxY, e.y+10, e.stemEnd!==undefined? e.stemEnd+6:-1e9); });
  const hasTrip = notes.some(n=>n.trip), hasMark=notes.some(n=>n.mark), hasTop = notes.some(n=>n.ferm||n.trill) || ev.some(e=>e.volta);
  const hasChord = notes.some(n=>n.chord) || opts.barNum;
  const topY = minY - (hasTrip?16:0) - (hasTop?22:0) - (hasMark?24:0) - (hasChord?20:0);
  const hasDyn = notes.some(n=>n.dyn);
  const dynY = maxY + (hasDyn? 16:0);
  const countY = dynY + (opts.counts? 18:0);
  const lyrY = countY + (notes.some(n=>n.lyric)? 18:0);
  const sarY = lyrY + (opts.sargam? 18:0);
  const tabTop = sarY + (opts.tab? 18:0), tabGap=9;
  const H = (opts.tab? tabTop+5*tabGap+10 : sarY) - topY + 12;
  const svg=el("svg",{viewBox:`0 0 ${width} ${H}`, width, height:H, role:"img", "aria-label": spec.label||"Music example"});
  const yOff=-topY+4;
  const g0=el("g",{transform:`translate(0 ${yOff})`},svg);
  for(let i=0;i<5;i++) el("line",{x1:2,x2:width-4,y1:STOP+i*GAP,y2:STOP+i*GAP,stroke:"currentColor","stroke-width":1},g0);
  if(CL==="bass") bassClef(g0); else glyph(g0,"gclef8",6,STOP+30);
  let kx=44;
  if(info.sigCount){ const sh=[[3,5],[0,5],[4,5],[1,5],[5,4],[2,5],[6,4]], fl=[[6,4],[2,5],[5,4],[1,5],[4,4],[0,5],[3,4]]; const arr=info.flats?fl:sh;
    for(let i=0;i<info.sigCount;i++){ const [l,o]=arr[i]; glyph(g0, info.flats?"flat":"sharp", kx, ny(dia(l,o)-(CL==="bass"?2:0))); kx+=9; } }
  const tsx = 44+sigW+8;
  if(opts.hideTime){} else if(ti.sym==="C") glyph(g0,"tsC",tsx,STOP+20); else if(ti.sym==="cut") glyph(g0,"tsCut",tsx,STOP+20);
  else { const dg=(n,y)=>{ const s=String(n); let xx=tsx + (s.length===1? 2: -3); [...s].forEach(ch=>{ glyph(g0,"ts"+ch,xx,y); xx+= ch==="1"? 13 : 18; }); }; dg(ti.num, STOP+10); dg(ti.den, STOP+30); }
  // ---- barlines
  const dots = (xx)=>{ el("circle",{cx:xx,cy:STOP+15,r:2.2,fill:"currentColor"},g0); el("circle",{cx:xx,cy:STOP+25,r:2.2,fill:"currentColor"},g0); };
  ev.forEach(e=>{
    if(e.type!=="bar") return; const bx=e.x;
    if(e.kind==="|") el("line",{x1:bx,x2:bx,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},g0);
    else if(e.kind==="||"){ el("line",{x1:bx-3,x2:bx-3,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},g0); el("line",{x1:bx,x2:bx,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},g0); }
    else if(e.kind==="|."){ el("line",{x1:bx-5,x2:bx-5,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},g0); el("rect",{x:bx-2,y:STOP,width:4,height:40,fill:"currentColor"},g0); }
    else if(e.kind==="|:"){ el("rect",{x:bx,y:STOP,width:4,height:40,fill:"currentColor"},g0); el("line",{x1:bx+8,x2:bx+8,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},g0); dots(bx+14); }
    else if(e.kind===":|"){ dots(bx-12); el("line",{x1:bx-6,x2:bx-6,y1:STOP,y2:STOP+40,stroke:"currentColor","stroke-width":1},g0); el("rect",{x:bx-2,y:STOP,width:4,height:40,fill:"currentColor"},g0); }
    else if(e.kind===":|:"){ dots(bx-10); el("rect",{x:bx-4,y:STOP,width:4,height:40,fill:"currentColor"},g0); el("rect",{x:bx+2,y:STOP,width:4,height:40,fill:"currentColor"},g0); dots(bx+12); }
  });
  // ---- voltas
  ev.forEach((e,i)=>{ if(e.type!=="n" || !e.volta) return; let end=width-8; for(let k=i+1;k<ev.length;k++) if(ev[k].type==="bar"){ end=ev[k].x-4; break; }
    const vy=topY+ (hasMark?24:0) + 6; el("path",{d:`M${e.x-6} ${vy+14} V${vy} H${end}`,fill:"none",stroke:"currentColor","stroke-width":1},g0);
    const t=el("text",{x:e.x-2,y:vy+11,"font-size":11,"font-weight":700,fill:"currentColor","font-family":"var(--body)"},g0); t.textContent=e.volta+"."; });
  // ---- notes
  if(opts.barNum){ const t=el("text",{x:2,y:topY+14,"font-size":10,"font-weight":700,fill:"var(--muted)","font-family":"var(--mono)"},g0); t.textContent=opts.barNum; }
  notes.forEach((e,idx)=>{
    if(e.sel) el("rect",{x:e.x-6,y:Math.min(STOP-6,e.rest?STOP:e.y-10, e.stemEnd!==undefined? e.stemEnd-2:1e9),width:24,height:Math.max(STOP+46, e.rest?STOP+40:e.y+10, e.stemEnd!==undefined? e.stemEnd+2:-1e9)-Math.min(STOP-6,e.rest?STOP:e.y-10, e.stemEnd!==undefined? e.stemEnd-2:1e9),rx:6,fill:"var(--accent)","fill-opacity":0.18},g0);
    const g=el("g",{class:"sc-n","data-i":idx, style: e.warn? "color:var(--bad)" : (e.star||e.sel)? "color:var(--accent)" : ""},g0); e.g=g;
    if(e.rest){
      const rg={w:"rw",h:"rh",q:"rq",e:"re",s:"r16"}[e.dur], ry={w:STOP+10,h:STOP+20,q:STOP+20,e:STOP+20,s:STOP+20}[e.dur];
      glyph(g, rg, e.x, ry); if(e.dots) el("circle",{cx:e.x+16,cy:STOP+15,r:1.8,fill:"currentColor"},g);
      if(e.ferm) glyph(g,"fermata",e.x-2, Math.min(STOP-8, minY-4));
    } else {
      for(let q=-2;q>=e.p;q-=2) el("line",{x1:e.x-5,x2:e.x+16,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g);
      for(let q=10;q<=e.p;q+=2) el("line",{x1:e.x-5,x2:e.x+16,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g);
      if(e.showAcc!==null && e.showAcc!==undefined) glyph(g, e.showAcc===1?"sharp":e.showAcc===-1?"flat":"natural", e.x-12, e.y);
      glyph(g, e.dur==="w"?"whole": e.dur==="h"?"half":"head", e.x, e.y);
      if(e.dots){ const dy = (e.p%2===0)? e.y-5 : e.y; for(let d=0; d<e.dots; d++) el("circle",{cx:e.x+(e.dur==="w"?20:16)+d*6,cy:dy,r:1.8,fill:"currentColor"},g); }
      if(e.dur!=="w"){ const sx=stemX(e); el("line",{x1:sx,x2:sx,y1:e.y+(e.up?-2:2),y2:e.stemEnd,stroke:"currentColor","stroke-width":1.2},g);
        if(!e.beam && (e.dur==="e"||e.dur==="s")) glyph(g, e.dur==="e"? (e.up?"flagUp":"flagDown") : (e.up?"flag16Up":"flag16Down"), sx-0.6, e.stemEnd); }
      const side = e.up? 1 : -1;  // articulations go on the notehead side away from the stem
      let ay = e.y + side*11;
      if(e.stacc){ el("circle",{cx:e.x+5.8,cy:ay,r:1.9,fill:"currentColor"},g); ay+=side*8; }
      if(e.ten){ el("line",{x1:e.x,x2:e.x+12,y1:ay,y2:ay,stroke:"currentColor","stroke-width":1.6},g); ay+=side*8; }
      if(e.accent){ glyph(g,"accent", e.x-1, ay + (side>0? 6 : 0)); }
      if(e.ferm) glyph(g,"fermata", e.x-6, Math.min(STOP-8, minY-4));
      if(e.trill) glyph(g,"trill", e.x-4, Math.min(STOP-8, minY-4));
      if(e.grace){ const gr=e.grace, gp=dia(gr.letter,gr.oct)+CO-DIA_E4, gy=ny(dia(gr.letter,gr.oct)+CO), gx=e.x-15 - (e.showAcc!==null&&e.showAcc!==undefined?10:0);
        const gg=el("g",{transform:`translate(${gx} ${gy}) scale(0.62) translate(${-gx} ${-gy})`},g); glyph(gg,"head",gx,gy);
        el("line",{x1:gx+7,x2:gx+7,y1:gy-1,y2:gy-22,stroke:"currentColor","stroke-width":1},g); glyph(g,"flagUp",gx+6.6,gy-22);
        el("line",{x1:gx+2,x2:gx+13,y1:gy-8,y2:gy-17,stroke:"currentColor","stroke-width":1},g);
        for(let q=-2;q>=gp;q-=2) el("line",{x1:gx-3,x2:gx+10,y1:ny(DIA_E4+q),y2:ny(DIA_E4+q),stroke:"currentColor","stroke-width":1},g); }
    }
    if(e.dyn){ const t=el("text",{x:e.x+2,y:dynY,"font-size":/^[a-z]{1,3}$/.test(e.dyn)?15:12,"font-style":"italic","font-weight":700,fill:"currentColor","font-family":"Georgia, 'Times New Roman', serif"},g0); t.textContent=e.dyn; }
    if(e.mark){ const my=topY+12; el("circle",{cx:e.x+6,cy:my,r:9,fill:"var(--accent)"},g0); const t=el("text",{x:e.x+6,y:my+4,"text-anchor":"middle","font-size":11,"font-weight":700,fill:"var(--accent-ink)","font-family":"var(--body)"},g0); t.textContent=e.mark; }
    if(e.chord){ const t=el("text",{x:e.x,y:topY+14,"font-size":13,"font-weight":700,fill:"var(--ink)","font-family":"var(--body)"},g0); t.textContent=e.chord; }
    if(e.lyric){ const t=el("text",{x:e.x+6,y:lyrY,"text-anchor":"middle","font-size":12,fill:"var(--ink)","font-family":"var(--body)"},g0); t.textContent=e.lyric; }
    if(opts.sargam && !e.rest && e.sar){ const t=el("text",{x:e.x+6,y:sarY,"text-anchor":"middle","font-size":11,"font-weight":600,fill:"var(--note)","font-family":"var(--body)"},g0); t.textContent=e.sar; }
    if(opts.counts){ const lab=countLabel(e.pos, ti, compound, e); const t=el("text",{x:e.x+6,y:countY,"text-anchor":"middle","font-size":11,"font-weight":700,fill: /^\d/.test(lab)?"var(--accent)":"var(--muted)","font-family":"var(--mono)"},g0); t.textContent=lab; }
  });
  // ---- beams
  beams.forEach(b=>{ const up=b[0].up, yb=b[0].stemEnd, th=5, x1=stemX(b[0])-0.6, x2=stemX(b[b.length-1])+0.6;
    el("rect",{x:x1, y: up? yb : yb-th, width:x2-x1, height:th, fill:"currentColor"},g0);
    const y2 = up? yb+8 : yb-8-th;
    b.forEach((n,i)=>{ if(n.dur!=="s") return; const nxt=b[i+1], prv=b[i-1];
      if(nxt && nxt.dur==="s") el("rect",{x:stemX(n)-0.6, y:y2, width:stemX(nxt)-stemX(n)+1.2, height:th, fill:"currentColor"},g0);
      else if(!(prv && prv.dur==="s")){ const dir = nxt? 1 : -1; el("rect",{x: dir>0? stemX(n)-0.6 : stemX(n)-9, y:y2, width:9.6, height:th, fill:"currentColor"},g0); } });
  });
  // ---- ties
  notes.forEach((e,i)=>{ if(!e.tie || e.rest) return; const n=notes[i+1]; if(!n || n.rest) return;
    const below = e.up, yy = e.y + (below? 7 : -7), x1=e.x+12, x2=n.x, mid=(x1+x2)/2, c= below? 7 : -7;
    el("path",{d:`M${x1} ${yy} Q${mid} ${yy+c} ${x2} ${yy} Q${mid} ${yy+c*0.65} ${x1} ${yy}`,fill:"currentColor",stroke:"currentColor","stroke-width":0.6},g0); });
  // ---- slurs
  notes.forEach((e,i)=>{ if(!e.slurStart) return; let j=i; while(j<notes.length && !notes[j].slurEnd) j++; if(j>=notes.length) j=notes.length-1;
    const grp=notes.slice(i,j+1).filter(n=>!n.rest); const above = !grp[0].up;
    const yEdge = above ? Math.min(...grp.map(n=> n.up? n.stemEnd : n.y))-8 : Math.max(...grp.map(n=> n.up? n.y : n.stemEnd))+8;
    const x1=grp[0].x+6, x2=grp[grp.length-1].x+6, mid=(x1+x2)/2, c= above? -12 : 12;
    el("path",{d:`M${x1} ${yEdge} Q${mid} ${yEdge+c} ${x2} ${yEdge} Q${mid} ${yEdge+c*0.75} ${x1} ${yEdge}`,fill:"currentColor",stroke:"currentColor","stroke-width":0.6},g0); });
  // ---- triplet brackets
  const tripIds=[...new Set(notes.filter(n=>n.trip).map(n=>n.trip))];
  tripIds.forEach(id=>{ const grp=notes.filter(n=>n.trip===id); const ys=grp.map(n=> n.rest? STOP : Math.min(n.y, n.stemEnd!==undefined? n.stemEnd : n.y)); const by=Math.min(STOP-4, ...ys)-10;
    const x1=grp[0].x-2, x2=grp[grp.length-1].x+14, mid=(x1+x2)/2;
    el("path",{d:`M${x1} ${by+5} V${by} H${mid-7} M${mid+7} ${by} H${x2} V${by+5}`,fill:"none",stroke:"currentColor","stroke-width":1},g0);
    const t=el("text",{x:mid,y:by+4,"text-anchor":"middle","font-size":12,"font-style":"italic","font-weight":700,fill:"currentColor","font-family":"Georgia, serif"},g0); t.textContent="3"; });
  if(opts.counts){ const t=el("text",{x:4,y:countY,"font-size":9.5,"font-weight":700,fill:"var(--muted)","font-family":"var(--body)"},g0); t.textContent="count"; }
  if(opts.sargam){ const t=el("text",{x:4,y:sarY,"font-size":9.5,"font-weight":700,fill:"var(--muted)","font-family":"var(--body)"},g0); t.textContent="sargam"; }
  if(opts.tab){ for(let k=0;k<6;k++) el("line",{x1:30,x2:width-4,y1:tabTop+k*tabGap,y2:tabTop+k*tabGap,stroke:"var(--muted)","stroke-width":0.8},g0);
    ["T","A","B"].forEach((c,k)=>{ const t=el("text",{x:10,y:tabTop+8+k*14,"font-size":11,"font-weight":700,fill:"var(--ink)","font-family":"var(--body)"},g0); t.textContent=c; });
    ev.forEach(e=>{ if(e.type==="bar") el("line",{x1:e.x,x2:e.x,y1:tabTop,y2:tabTop+5*tabGap,stroke:"var(--muted)","stroke-width":0.8},g0); });
    // redraw tab numbers on top of the lines
    notes.forEach(e=>{ if(e.rest || !e.tab || e.tabHide) return; const ty=tabTop+(e.tab.s-1)*tabGap; el("rect",{x:e.x+1,y:ty-6,width:String(e.tab.f).length>1?13:9,height:12,fill:"var(--surface)"},g0); const t=el("text",{x:e.x+6,y:ty+4,"text-anchor":"middle","font-size":11,"font-weight":700,fill:"var(--ink)","font-family":"var(--mono)"},g0); t.textContent=e.tab.f; }); }
  return {svg, ev, notes, ti, compound, groups, yOff, xStart, width};
}
function countLabel(pos, ti, compound, e){
  const tol=1e-6, fr=x=>Math.abs(x-Math.round(x))<tol;
  if(compound){ const u=pos/0.5; if(fr(u)) return String(Math.round(u)+1); const base=Math.floor(u+tol); return fr(u-base-0.5)? "&" : "·"; }
  const unit=4/ti.den, u=pos/unit; const b=Math.floor(u+tol), f=u-b;
  if(Math.abs(f)<tol) return String(b+1);
  if(Math.abs(f-0.5)<tol) return "&";
  if(Math.abs(f-0.25)<tol) return "e";
  if(Math.abs(f-0.75)<tol) return "a";
  if(Math.abs(f-1/3)<1e-3) return "trip"; if(Math.abs(f-2/3)<1e-3) return "let";
  return "·";
}
/* playback order, following repeats and first/second endings */
function playOrder(ev){
  const bars=[[]]; const kinds=[];
  ev.forEach(e=>{ if(e.type==="bar"){ kinds.push(e.kind); bars.push([]); } else if(e.type==="n") bars[bars.length-1].push(e); });
  while(bars.length && !bars[bars.length-1].length) bars.pop();
  const out=[]; let start=0, i=0, pass=1, guard=0;
  const startRepeatBefore = b => b>0 && (kinds[b-1]==="|:"||kinds[b-1]===":|:");
  while(i<bars.length && guard++<200){
    if(startRepeatBefore(i) && pass===1) start=i;
    const bar=bars[i]; const v=bar.find(n=>n.volta);
    if(v && +v.volta===1 && pass===2){ i++; continue; }
    bar.forEach(n=>out.push(n));
    const k=kinds[i];
    if((k===":|"||k===":|:") && pass===1){ pass=2; i=start; continue; }
    if((k===":|"||k===":|:") && pass===2){ pass=1; }
    i++;
  }
  return out;
}
function figScore(el0){
  const spec={time:el0.dataset.time||"4/4", key:+(el0.dataset.key||0), notes:el0.dataset.notes, group:el0.dataset.group, label:el0.dataset.caption, pickup:el0.dataset.pickup};
  const counts = el0.dataset.counts!=="0";
  el0.innerHTML="";
  const wrap=document.createElement("div"); wrap.className="scorebox"; el0.appendChild(wrap);
  let res=scoreSVG(spec,{counts}); wrap.appendChild(res.svg);
  const bar=document.createElement("div"); bar.className="row"; bar.style.cssText="gap:8px;align-items:center;margin-top:4px";
  const btn=document.createElement("button"); btn.type="button"; btn.className="btn ghost"; btn.textContent="▶ Play";
  const tempo=+(el0.dataset.tempo||72);
  const cap=document.createElement("span"); cap.className="figcap"; cap.textContent=el0.dataset.caption||"";
  bar.append(btn,cap); el0.appendChild(bar);
  let timers=[];
  const stop=()=>{ timers.forEach(clearTimeout); timers=[]; res.notes.forEach(n=>n.g && n.g.classList.remove("sc-on")); btn.textContent="▶ Play"; stopAll(); };
  btn.onclick=()=>{
    if(timers.length){ stop(); return; }
    stopPlayback(); ctx(); btn.textContent="■ Stop";
    const q=60/tempo, order=playOrder(res.ev), ti=res.ti, unitQ=4/ti.den, barQ=ti.num*unitQ;
    const clickStep = res.compound? 1.5 : unitQ, pk = spec.pickup? +spec.pickup : 0, lead=(barQ - pk)*q + (pk? 0 : 0);
    for(let b=0;b<(barQ-pk)/clickStep-1e-6;b++) click(b*clickStep*q, b===0);
    let t=0; let held=null;
    order.forEach(n=>{
      const at=lead+t*q;
      if(!n.rest){
        if(n.grace) play(n.grace.midi-12, Math.max(0,at-0.07), 0.4);
        if(!held) play(n.midi-12, at, n.accent? 0.7 : n.stacc? 0.42 : 0.55);
        held = n.tie ? n : null;
      } else held=null;
      timers.push(setTimeout(()=>{ res.notes.forEach(m=>m.g && m.g.classList.remove("sc-on")); if(n.g) n.g.classList.add("sc-on"); }, at*1000));
      t += n.beats * (n.ferm? 2 : 1);
    });
    for(let b=0; b*clickStep < t-1e-6; b++){ const pb=(b*clickStep + (pk? barQ-pk : 0))%barQ; click(lead+b*clickStep*q, Math.abs(pb)<1e-6); }
    timers.push(setTimeout(stop, (lead+t*q)*1000+400));
  };
}

/* ---------- guide figures, part 2 ---------- */
const COUNTS = { 4:["1","2","3","4"], 6:["1","2","3","4","5","6"], 8:["1","&","2","&","3","&","4","&"], 12:["1","tri","let","2","tri","let","3","tri","let","4","tri","let"], 16:["1","e","&","a","2","e","&","a","3","e","&","a","4","e","&","a"] };
let rgActive=null;
function stopRgrid(){ if(rgActive){ clearInterval(rgActive.timer); rgActive.btn.textContent="▶ Play"; rgActive.cells.forEach(c=>c.classList.remove("now")); rgActive=null; } }
function figRgrid(el0){
  const n=+el0.dataset.steps, hits=el0.dataset.hits.split(""), counts=el0.dataset.count? el0.dataset.count.split(" ") : COUNTS[n];
  const wrap=document.createElement("div"); wrap.className="rgrid";
  const grid=document.createElement("div"); grid.className="rgcells"; grid.style.gridTemplateColumns=`repeat(${n}, minmax(26px,1fr))`;
  const cells=hits.map((h,i)=>{ const c=document.createElement("div"); c.className="rgc"+(h!=="."?" hit":"")+((n===16?i%4===0:n===12?i%3===0:n===8?i%2===0:true)?" beat":"");
    c.innerHTML=`<span class="ct">${counts[i]||""}</span><span class="hv">${h==="."?"":h==="x"?"●":h}</span>`; grid.appendChild(c); return c; });
  const bar=document.createElement("div"); bar.className="row"; bar.style.cssText="gap:8px;align-items:center";
  const btn=document.createElement("button"); btn.type="button"; btn.className="btn ghost"; btn.textContent="▶ Play";
  const cap=document.createElement("span"); cap.className="figcap"; cap.textContent=el0.dataset.label||"";
  bar.append(btn,cap); wrap.append(grid,bar); el0.appendChild(wrap);
  const G=[43,47,50,55,59,67];
  btn.onclick=()=>{
    if(rgActive && rgActive.btn===btn){ stopRgrid(); return; }
    stopRgrid(); ctx();
    const beats = n===16?4: n===12?4: n===8?4: n===6?6: n;
    const stepDur = (60/ex.tempo)*beats/n * (n===6? 1 : 1);
    let i=0; btn.textContent="■ Stop";
    const tick=()=>{ cells.forEach(c=>c.classList.remove("now")); cells[i].classList.add("now"); const h=hits[i];
      if(h==="D"){ G.forEach((m,k)=>play(m,k*0.012, i===0?0.32:0.24)); }
      else if(h==="U"){ G.slice(2).reverse().forEach((m,k)=>play(m,k*0.012,0.17)); }
      else if(h==="x"){ click(0, i===0); }
      if(document.getElementById("clickOn").checked && (n===16? i%4===0 : n===12? i%3===0 : n===8? i%2===0 : true) && h!=="x") click(0, i===0);
      i=(i+1)%n; };
    tick(); rgActive={btn, cells, timer:setInterval(tick, stepDur*1000)};
  };
}
function writtenName(m){ const pc=m%12; const nm=isNat(pc)?SHARP[pc]:SHARP[pc]+"/"+FLAT[pc]; return nm+(Math.floor(m/12)); /* written octave = sounding + 1 */ }
function figPosmap(el0){
  const p=+el0.dataset.pos, frets=[p,p+1,p+2,p+3];
  const t=document.createElement("table"); t.className="gt posmap";
  t.innerHTML=`<caption>Position ${["","I","II","III","IV","V","VI","VII","VIII","IX","X"][p]||p} · first finger at fret ${p}${p===1?" (first position also uses the open strings)":""}</caption>`;
  const head=`<tr><th>String</th>${p===1?"<th>Open</th>":""}${frets.map((f,i)=>`<th>Finger ${i+1}<br><small>fret ${f}</small></th>`).join("")}</tr>`;
  let rows="";
  for(let s=1;s<=6;s++){
    const cellsArr=[]; if(p===1) cellsArr.push(OPEN[s]); frets.forEach(f=>cellsArr.push(OPEN[s]+f));
    rows+=`<tr><td><b>${s}</b> (${["","e","B","G","D","A","E"][s]})</td>${cellsArr.map(m=>`<td class="${isNat(m%12)?"nat":"acc"}">${writtenName(m)}</td>`).join("")}</tr>`;
  }
  t.innerHTML+=`<thead>${head}</thead><tbody>${rows}</tbody>`;
  const w=document.createElement("div"); w.className="gtw"; w.appendChild(t); el0.appendChild(w);
  figCaption(el0,"Written notes (one octave above the sound). Shaded cells are natural notes. Fingers may stretch one fret outside the position when the music needs it.");
}
function placeIn(m, p){
  const lo = p===1?0:p, hi = p+3;
  let best=null;
  for(let s=6;s>=1;s--){ const f=m-OPEN[s]; if(f<0) continue; const d = f<lo? lo-f : f>hi? f-hi : 0; if(d>1) continue; if(!best || d<best.d || (d===best.d && s>best.s)) best={s,f,d}; }
  return best;
}
function figMultipos(el0){
  const toks=el0.dataset.notes.split(/\s+/).map(parseNote), pos=el0.dataset.positions.split(/\s+/).map(Number);
  pos.forEach(p=>{
    const notes=toks.map(n=>{ const sound=NATPC[n.letter]+n.acc+12*(n.oct+1)-12; const pl=placeIn(sound,p); return {...n, label:LETTERS[n.letter]+accStr(n.acc), sub: pl? `${pl.s}·${pl.f}` : "—", onClick:()=>play(sound)}; });
    const w=document.createElement("div"); w.className="figitem"; w.appendChild(staffRun(notes, scaleInfo(0,"major"), {rhythm:"w", free:true, where:true, capLabel:"written"}));
    figCaption(w, `Position ${["","I","II","III","IV","V","VI","VII","VIII","IX"][p]} (fret ${p})`); el0.appendChild(w);
  });
}
function triadVoicings(rootPc, q){
  const ints = q==="min"?[0,3,7]:[0,4,7], pcs=ints.map(i=>mod(rootPc+i,12));
  const sets=[[3,2,1],[4,3,2],[5,4,3],[6,5,4]];
  const invs=[[0,1,2],[1,2,0],[2,0,1]], invName=["root position","1st inversion","2nd inversion"];
  const out=[];
  sets.forEach(set=>{
    invs.forEach((ord,k)=>{
      for(let base=0; base<=12; base++){
        const fr=set.map((s,j)=>{ for(let f=base; f<=base+4; f++) if((OPEN[s]+f)%12===pcs[ord[j]]) return f; return null; });
        if(fr.includes(null)) continue;
        const mids=set.map((s,j)=>OPEN[s]+fr[j]); if(!(mids[0]<mids[1] && mids[1]<mids[2])) continue;
        const fretted=fr.filter(f=>f>0); if(fretted.length && Math.max(...fretted)-Math.min(...fretted)>3) continue;
        const frets=[null,null,null,null,null,null]; set.forEach((s,j)=>{ frets[6-s]=fr[j]; });
        const uniq=[...new Set(fretted)].sort((a,b)=>a-b);
        const fg=frets.map(f=>f===null||f===0?0: uniq.indexOf(f)+1+(uniq.length<3 && Math.max(...uniq)-Math.min(...uniq)>=2 && f===Math.max(...uniq)?1:0));
        out.push({frets, fg, n:`${invName[k]} · strings ${set.join("-")}`, set:set.join("-"), k}); break;
      }
    });
  });
  return out;
}
function figTriads(el0){
  const r=+el0.dataset.root, q=el0.dataset.q, nm=chName(r,q);
  const vs=triadVoicings(r,q);
  [...new Set(vs.map(v=>v.set))].forEach(set=>{
    const lab=document.createElement("div"); lab.className="figcap"; lab.style.fontWeight="700"; lab.textContent=`${nm} on strings ${set}`; el0.appendChild(lab);
    const row=document.createElement("div"); row.className="figrow";
    vs.filter(v=>v.set===set).forEach(v=>{ const b=document.createElement("button"); b.type="button"; b.className="shapebtn"; b.appendChild(chordBox(v,{rootPc:r,title:["Root","1st inv.","2nd inv."][v.k]})); b.onclick=()=>strumV(v,0,0.04); row.appendChild(b); });
    el0.appendChild(row);
  });
}
let droneState={on:false,timer:null,btn:null};
function stopDrone(){ if(droneState.timer) clearInterval(droneState.timer); droneState.on=false; if(droneState.btn) droneState.btn.textContent=droneState.btn.dataset.label; }
function figDrone(el0){
  let root=+el0.dataset.root;
  const box=document.createElement("div"); box.className="dronebox";
  const keyRow=document.createElement("div"); keyRow.className="chips";
  const btn=document.createElement("button"); btn.type="button"; btn.className="btn";
  const modesRow=document.createElement("div"); modesRow.className="chips";
  const render=()=>{
    keyRow.innerHTML=""; KEYNAMES.forEach((k,i)=>{ const b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=k; b.setAttribute("aria-pressed",String(i===root)); b.onclick=()=>{ root=i; const was=droneState.on && droneState.btn===btn; stopDrone(); render(); if(was) start(); }; keyRow.appendChild(b); });
    btn.dataset.label=`▶ Drone on ${KEYNAMES[root]} (Sa)`; if(!(droneState.on && droneState.btn===btn)) btn.textContent=btn.dataset.label;
    modesRow.innerHTML=""; el0.dataset.modes.split(" ").forEach(id=>{ const sc=SCALES.find(s=>s.id===id); const b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=`${KEYNAMES[root].split("/")[0]} ${sc.name.split(" (")[0]}`; b.onclick=()=>tryIt({go:"explorer", root:String(root), scale:id, panel:"finger"}); modesRow.appendChild(b); });
  };
  const start=()=>{ ctx(); stopDrone(); droneState={on:true,btn,timer:null}; btn.textContent="■ Stop drone";
    const sa=48+mod(root,12) - (root>4?12:0), pa=sa+7, seq=[pa, sa+12, sa+12, sa]; let i=0;
    const tick=()=>{ play(seq[i], 0, 0.42); if(i===3) play(sa-12,0,0.3); i=(i+1)%4; }; tick(); droneState.timer=setInterval(tick, 700); };
  btn.onclick=()=>{ if(droneState.on && droneState.btn===btn){ stopDrone(); } else start(); };
  const l1=document.createElement("span"); l1.className="lbl"; l1.textContent="Sa (the drone's root)";
  const l2=document.createElement("span"); l2.className="lbl"; l2.textContent="Open a mode on this Sa in the Scale explorer (the drone keeps playing)";
  box.append(l1,keyRow,btn,l2,modesRow); el0.appendChild(box); render();
}
const PLAN=[
  ["Beginner (0–6 months)",["Tune by ear and with a tuner","Name all open strings instantly","Play Em, E, Am, A, D, G, C, Dm cleanly","30 one-minute changes on G ↔ C","Strum the folk pattern in time at 80 bpm","Read every note in first position slowly","C major scale in open position from memory","A minor pentatonic box 1 at 80 bpm (eighths)"]],
  ["Early intermediate (6–12 months)",["E-shape and A-shape barre chords for any root","Name notes on strings 6 and 5 in under 2 seconds","Minor pentatonic in all five positions","Key signatures up to 4♯ and 4♭ by sight","Read a simple melody in fifth position","Transcribe a 4-bar melody by ear","Play a full Bollywood song with chords and strumming"]],
  ["Intermediate (1–2 years)",["Major scale in all five CAGED positions in 3 keys","Diatonic 7th chords and Roman numerals in any key","Triads and inversions on strings 1-2-3 and 2-3-4","Improvise over I–V–vi–IV with the backing track","Sight-read in two positions at a steady tempo","Use harmonic minor over V7 in minor songs","Arrange a film-song mukhda for solo guitar"]],
  ["Advanced (2+ years)",["All seven modes over a drone, in any key","3-notes-per-string patterns at 120 bpm sixteenths","Arpeggios of all diatonic 7th chords across the neck","Transcribe a full guitar solo","Play fluently in any key and position","Play raga phrases (Yaman, Bhairavi, Kafi) with meend and kan","Perform or record three complete songs"]],
];
function figPlanner(el0){
  const st=store.get("plan",{});
  PLAN.forEach(([stage,goals],si)=>{
    const h=document.createElement("h3"); h.textContent=stage; h.style.marginTop="14px"; el0.appendChild(h);
    const done=goals.filter((g,gi)=>st[si+":"+gi]).length;
    const prog=document.createElement("div"); prog.className="planprog"; prog.innerHTML=`<span style="width:${Math.round(done/goals.length*100)}%"></span>`; el0.appendChild(prog);
    const cnt=document.createElement("div"); cnt.className="figcap"; cnt.textContent=`${done} of ${goals.length} done`; el0.appendChild(cnt);
    goals.forEach((g,gi)=>{ const id="plan-"+si+"-"+gi; const lab=document.createElement("label"); lab.className="toggle planitem";
      const cb=document.createElement("input"); cb.type="checkbox"; cb.id=id; cb.checked=!!st[si+":"+gi];
      cb.onchange=()=>{ const s2=store.get("plan",{}); s2[si+":"+gi]=cb.checked; store.set("plan",s2); el0.innerHTML=""; figPlanner(el0); };
      lab.append(cb, document.createTextNode(" "+g)); el0.appendChild(lab); });
  });
}


/* ---------- guide audiobook (browser text-to-speech) ---------- */
const tts = { ok: ("speechSynthesis" in window) && ("SpeechSynthesisUtterance" in window), queue:[], i:0, playing:false, paused:false, ch:null, rate: store.get("ttsRate",1), voice: store.get("ttsVoice",""), cont: store.get("ttsCont",true), gen:0 };
const ORD={1:"unison",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"octave"};
function speakable(t){
  return t.replace(/\s+/g," ")
    .replace(/𝄫/g," double flat ").replace(/𝄪/g," double sharp ")
    .replace(/([A-G])♯/g,"$1 sharp").replace(/([A-G])♭/g,"$1 flat")
    .replace(/♭(\d)/g," flat $1").replace(/♯(\d)/g," sharp $1").replace(/ø7?/g," half-diminished 7 ").replace(/♯/g," sharp").replace(/♭/g," flat")
    .replace(/(\d)\s*[–-]\s*(\d)/g,"$1 to $2").replace(/\s[–—]\s/g,", ").replace(/→/g," to ").replace(/↔/g," and ")
    .replace(/·/g,", ").replace(/°7/g," diminished seventh").replace(/°/g," diminished").replace(/\bbpm\b/g,"beats per minute")
    .replace(/&/g," and ").replace(/\bTAB\b/g,"tab").replace(/\be\.g\./g,"for example").replace(/\bi\.e\./g,"that is")
    .replace(/\s\/\s/g," or ").replace(/\(([^)]{0,3})\)/g,"$1")
    .replace(/♮/g," natural ").replace(/\bM([2367])\b/g,(m,n)=>"major "+ORD[n]).replace(/\bm([2367])\b/g,(m,n)=>"minor "+ORD[n]).replace(/\bP([1458])\b/g,(m,n)=>"perfect "+ORD[n])
    .replace(/\s\+\s/g," plus ").replace(/maj7/g," major 7").replace(/maj9/g," major 9").replace(/\b([A-G](?: sharp| flat)?)m(?=7|6|9|\b)/g,"$1 minor ").replace(/m7 flat 5/g,"minor 7 flat 5")
    .replace(/\bvs\b\.?/g,"versus").replace(/\s+/g," ").trim();
}
function chapterBlocks(ch){
  const out=[];
  ch.querySelectorAll("h2,h3,p,li,tr,dt,dd,.note").forEach(el=>{
    if(el.closest(".gfig") || el.closest("pre") || el.classList.contains("gnext") || el.closest(".gnext")) return;
    if(el.tagName==="LI" && el.querySelector("li")) return;
    let text;
    if(el.tagName==="TR"){ if(el.closest("thead")) return; const cells=[...el.children].map(c=>c.textContent.trim()).filter(Boolean); if(!cells.length) return;
      const heads=[...(el.closest("table").querySelectorAll("thead th"))].map(h=>h.textContent.trim());
      text = cells.map((c,k)=> k===0 || !heads[k] ? c : `${heads[k]}: ${c}`).join(". "); }
    else { if(el.tagName==="P" && el.closest("li")) return; const clone=el.cloneNode(true); clone.querySelectorAll(".ttsbtn").forEach(b=>b.remove()); text=clone.textContent; }
    if(el.tagName==="H2") text = "Chapter " + text.replace(/^(\d+[A-Z]?)\.\s*/,"$1. ");
    text=speakable(text||""); if(text.length>1) out.push({el, text});
  });
  return out;
}
function ttsVoices(){ return tts.ok ? speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)) : []; }
function pickVoice(){ const vs=ttsVoices(); return vs.find(v=>v.name===tts.voice) || vs.find(v=>/en[-_]IN/i.test(v.lang)) || vs.find(v=>/en[-_]GB/i.test(v.lang)) || vs[0] || null; }
function ttsBar(){ return document.getElementById("ttsBar"); }
function ttsRender(){
  const bar=ttsBar(); if(!bar) return;
  bar.hidden = !(tts.playing || tts.paused);
  document.getElementById("ttsPlay").textContent = tts.playing && !tts.paused ? "❚❚" : "▶";
  document.getElementById("ttsPlay").setAttribute("aria-label", tts.playing && !tts.paused ? "Pause" : "Play");
  const it=tts.queue[tts.i]; document.getElementById("ttsNow").textContent = tts.ch ? tts.ch.querySelector("h2").firstChild.textContent.trim() + (it? ` · ${tts.i+1}/${tts.queue.length}` : "") : "";
  document.querySelectorAll(".ttsbtn").forEach(b=>{ const on = tts.ch && b.dataset.ch===tts.ch.id && (tts.playing||tts.paused); b.textContent = on ? "🔊 Reading…" : "🔊 Listen"; });
}
function ttsMark(){
  document.querySelectorAll(".reading").forEach(e=>e.classList.remove("reading"));
  const it=tts.queue[tts.i]; if(!it) return;
  it.el.classList.add("reading");
  if(!document.getElementById("view-guide").hidden){ const r=it.el.getBoundingClientRect(); if(r.top<60 || r.bottom>window.innerHeight-90){ try{ it.el.scrollIntoView({block:"center", behavior:"smooth"}); }catch(e){ it.el.scrollIntoView(); } } }
}
function ttsSpeak(){
  if(!tts.ok) return;
  const gen=++tts.gen;
  speechSynthesis.cancel();
  if(tts.i>=tts.queue.length){
    const chs=[...document.querySelectorAll("#gbody .gch")], k=chs.indexOf(tts.ch);
    if(tts.cont && chs[k+1]){ ttsStartChapter(chs[k+1], 0); return; }
    ttsStop(); return;
  }
  const it=tts.queue[tts.i]; ttsMark(); ttsRender();
  const u=new SpeechSynthesisUtterance(it.text); const v=pickVoice(); if(v){ u.voice=v; u.lang=v.lang; } else u.lang="en-IN";
  u.rate=tts.rate; u.pitch=1;
  u.onend=()=>{ if(gen!==tts.gen || !tts.playing || tts.paused) return; tts.i++; setTimeout(()=>{ if(gen===tts.gen) ttsSpeak(); }, it.el.tagName==="H2"||it.el.tagName==="H3"? 350 : 120); };
  u.onerror=e=>{ if(gen!==tts.gen) return; if(e.error==="interrupted"||e.error==="canceled") return; tts.i++; ttsSpeak(); };
  speechSynthesis.speak(u);
  store.set("ttsPos", {ch:tts.ch.id, i:tts.i});
}
function ttsStartChapter(ch, i=0){
  if(!tts.ok) return;
  stopPlayback();
  tts.ch=ch; tts.queue=chapterBlocks(ch); tts.i=Math.min(i, Math.max(0,tts.queue.length-1)); tts.playing=true; tts.paused=false;
  ttsSpeak();
}
function ttsToggle(){
  if(!tts.ok) return;
  if(!tts.playing && !tts.paused){ const pos=store.get("ttsPos",null), ch=pos && document.getElementById(pos.ch); ttsStartChapter(ch || document.querySelector("#gbody .gch"), pos? pos.i : 0); return; }
  if(tts.paused){ tts.paused=false; tts.playing=true; ttsSpeak(); }
  else { tts.paused=true; tts.gen++; speechSynthesis.cancel(); }
  ttsRender();
}
function ttsStop(){ tts.gen++; if(tts.ok) speechSynthesis.cancel(); setTimeout(()=>{ if(actx) wakeAudio(); }, 300); tts.playing=false; tts.paused=false; document.querySelectorAll(".reading").forEach(e=>e.classList.remove("reading")); ttsRender(); }
function ttsSkip(d){ if(!tts.ch) return; tts.i=Math.max(0, Math.min(tts.queue.length-1, tts.i+d)); tts.playing=true; tts.paused=false; ttsSpeak(); }
function ttsSetup(){
  const note=document.getElementById("ttsNote");
  if(!tts.ok){ note.textContent="Read-aloud isn't available in this browser. Try Safari, Chrome or Edge."; return; }
  document.querySelectorAll("#gbody .gch").forEach(ch=>{
    const h=ch.querySelector("h2"); if(h.querySelector(".ttsbtn")) return;
    const b=document.createElement("button"); b.type="button"; b.className="ttsbtn"; b.dataset.ch=ch.id; b.textContent="🔊 Listen";
    b.onclick=e=>{ e.stopPropagation(); if(tts.ch===ch && (tts.playing||tts.paused)) ttsToggle(); else ttsStartChapter(ch,0); };
    h.appendChild(b);
  });
  // tap any paragraph while listening to jump there
  document.getElementById("gbody").addEventListener("click",e=>{
    if(!(tts.playing||tts.paused) || e.target.closest("button,a,input,.gfig")) return;
    const ch=e.target.closest(".gch"); if(!ch) return;
    const blocks=chapterBlocks(ch); const k=blocks.findIndex(b=>b.el===e.target || b.el.contains(e.target));
    if(k>=0){ tts.ch=ch; tts.queue=blocks; tts.i=k; tts.playing=true; tts.paused=false; ttsSpeak(); }
  });
  const sel=document.getElementById("ttsVoice");
  const fill=()=>{ const vs=ttsVoices(); sel.innerHTML=""; const cur=pickVoice();
    vs.forEach(v=>{ const o=document.createElement("option"); o.value=v.name; o.textContent=`${v.name} (${v.lang})`; if(cur && v.name===cur.name) o.selected=true; sel.appendChild(o); });
    sel.hidden = vs.length<2; };
  fill(); if(speechSynthesis.onvoiceschanged!==undefined) speechSynthesis.onvoiceschanged=fill;
  sel.onchange=()=>{ tts.voice=sel.value; store.set("ttsVoice",tts.voice); if(tts.playing && !tts.paused) ttsSpeak(); };
  const rate=document.getElementById("ttsRate"); rate.value=String(tts.rate);
  rate.onchange=()=>{ tts.rate=+rate.value; store.set("ttsRate",tts.rate); if(tts.playing && !tts.paused) ttsSpeak(); };
  const cont=document.getElementById("ttsCont"); cont.checked=tts.cont; cont.onchange=()=>{ tts.cont=cont.checked; store.set("ttsCont",tts.cont); };
  document.getElementById("ttsPlay").onclick=ttsToggle;
  document.getElementById("ttsPrev").onclick=()=>ttsSkip(-1);
  document.getElementById("ttsNext").onclick=()=>ttsSkip(1);
  document.getElementById("ttsStopBtn").onclick=ttsStop;
  document.getElementById("ttsStart").onclick=ttsToggle;
  const pos=store.get("ttsPos",null);
  if(pos && document.getElementById(pos.ch)) document.getElementById("ttsStart").textContent="🔊 Resume listening: "+document.getElementById(pos.ch).querySelector("h2").firstChild.textContent.trim();
  window.addEventListener("pagehide",()=>{ try{ speechSynthesis.cancel(); }catch(e){} });
}

/* ---------- original practice études (written pitch; guitar sounds an octave lower) ---------- */
const ETUDES = [
  {id:"first", title:"First Steps", level:"Beginner", root:0, scale:"major", rhythm:"q", tempo:80, pos:1,
   about:"C major in open position, mostly stepwise. Say the note names as you play.",
   bars:[[[0,"maj"],"C4 D4 E4 F4"],[[7,"maj"],"G4 F4 E4 D4"],[[0,"maj"],"E4 F4 G4 E4"],[[7,"maj"],"D4 E4 D4 B3"],
         [[0,"maj"],"C4 E4 G4 C5"],[[5,"maj"],"A4 G4 F4 A4"],[[7,"maj"],"G4 F4 E4 D4"],[[0,"maj"],"E4 D4 C4 C4"]]},
  {id:"bhupali", title:"Morning Bhupali", level:"Beginner", root:7, scale:"majpent", rhythm:"q", tempo:76, pos:1,
   about:"G major pentatonic (Sa Re Ga Pa Dha), the notes of raag Bhupali, over G, Em, C and D.",
   bars:[[[7,"maj"],"G4 A4 B4 D5"],[[4,"min"],"E5 D5 B4 A4"],[[0,"maj"],"G4 A4 B4 A4"],[[2,"maj"],"D5 B4 A4 G4"],
         [[7,"maj"],"B4 D5 E5 D5"],[[4,"min"],"B4 A4 G4 E4"],[[0,"maj"],"G4 A4 B4 D5"],[[7,"maj"],"B4 A4 G4 G4"]]},
  {id:"minor", title:"Minor Walk", level:"Beginner", root:9, scale:"minor", rhythm:"q", tempo:84, pos:1,
   about:"A minor with the harmonic-minor E7 at cadences: listen to the G♯ pulling up to A.",
   bars:[[[9,"min"],"A4 C5 B4 A4"],[[2,"min"],"F4 A4 G4 F4"],[[4,"7"],"E4 G#4 B4 D5"],[[9,"min"],"C5 B4 A4 E4"],
         [[5,"maj"],"F4 A4 C5 A4"],[[7,"maj"],"G4 B4 D5 B4"],[[4,"7"],"G#4 B4 D5 B4"],[[9,"min"],"A4 E4 A4 A4"]]},
  {id:"arp", title:"Arpeggio Étude", level:"Early intermediate", root:0, scale:"major", rhythm:"e", tempo:84, pos:1,
   about:"Broken chords in open position: keep each chord shape held down while you pick its notes.",
   bars:[[[0,"maj"],"C4 E4 G4 C5 G4 E4 C4 E4"],[[9,"min"],"A3 C4 E4 A4 E4 C4 A3 C4"],[[5,"maj"],"F3 A3 C4 F4 C4 A3 F3 A3"],[[7,"maj"],"G3 B3 D4 G4 D4 B3 G3 B3"],
         [[0,"maj"],"C4 E4 G4 C5 E5 C5 G4 E4"],[[2,"min"],"D4 F4 A4 D5 A4 F4 D4 F4"],[[7,"7"],"G3 B3 D4 F4 G4 F4 D4 B3"],[[0,"maj"],"C4 E4 G4 C5 G4 E4 C4 C4"]]},
  {id:"yaman", title:"Yaman Evening", level:"Intermediate", root:0, scale:"lydian", rhythm:"q", tempo:72, pos:1,
   about:"Raag Yaman on Sa = C (C Lydian): tivra Ma (F♯), and phrases that start from Ni below Sa.",
   bars:[[[0,"maj"],"B3 D4 E4 F#4"],[[2,"maj"],"A4 F#4 E4 D4"],[[4,"min"],"E4 F#4 G4 A4"],[[11,"min"],"B4 A4 F#4 E4"],
         [[0,"maj"],"E4 F#4 A4 B4"],[[2,"maj"],"C5 B4 A4 F#4"],[[4,"min"],"G4 F#4 E4 D4"],[[0,"maj"],"E4 D4 C4 C4"]]},
  {id:"bhairavi", title:"Bhairavi Lament", level:"Intermediate", root:4, scale:"phryg", rhythm:"q", tempo:66, pos:1,
   about:"Bhairavi on Sa = E (E Phrygian): the komal re (F) falling to Sa gives the pathos. Add slow vibrato.",
   bars:[[[4,"min"],"E4 F4 G4 A4"],[[5,"maj"],"A4 G4 F4 E4"],[[2,"min"],"D4 F4 A4 G4"],[[4,"min"],"F4 E4 D4 E4"],
         [[9,"min"],"A4 B4 C5 B4"],[[5,"maj"],"A4 G4 F4 A4"],[[7,"maj"],"G4 F4 D4 F4"],[[4,"min"],"G4 F4 E4 E4"]]},
  {id:"kafi", title:"Kafi Folk Dance", level:"Intermediate", root:2, scale:"dorian", rhythm:"e", tempo:96, pos:5,
   about:"D Dorian (Kafi thaat) in fifth position, in steady eighth notes. Alternate picking throughout.",
   bars:[[[2,"min"],"D4 E4 F4 G4 A4 G4 F4 E4"],[[7,"maj"],"D4 F4 A4 B4 C5 B4 A4 G4"],[[2,"min"],"F4 A4 D5 C5 B4 A4 G4 F4"],[[0,"maj"],"E4 G4 C5 B4 A4 G4 F4 E4"],
         [[2,"min"],"D4 F4 A4 B4 A4 G4 F4 E4"],[[0,"maj"],"E4 G4 C5 E5 D5 C5 B4 A4"],[[7,"maj"],"B4 A4 G4 F4 E4 F4 G4 E4"],[[2,"min"],"D4 A3 D4 F4 A4 F4 D4 D4"]]},
  {id:"fifth", title:"Fifth Position Study", level:"Intermediate", root:0, scale:"major", rhythm:"e", tempo:100, pos:5,
   about:"C major arpeggio-and-scale study entirely in fifth position. Keep one finger per fret.",
   bars:[[[0,"maj"],"C4 E4 G4 C5 E5 D5 C5 G4"],[[9,"min"],"A4 C5 E5 C5 A4 E4 A4 C5"],[[5,"maj"],"F4 A4 C5 F5 E5 C5 A4 F4"],[[7,"maj"],"G4 B4 D5 G5 F5 D5 B4 G4"],
         [[0,"maj"],"E5 C5 G4 E4 C4 E4 G4 C5"],[[2,"min"],"D5 F5 D5 A4 F4 A4 D5 F5"],[[7,"7"],"F5 D5 B4 G4 F4 G4 B4 D5"],[[0,"maj"],"C5 G4 E4 C4 E4 G4 C5 C5"]]},
];

/* =================== PRACTICE STATS, STREAK =================== */
const todayKey = (d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function markPracticed(){ const days=store.get("days",[]); const k=todayKey(); if(!days.includes(k)){ days.push(k); store.set("days",days.slice(-400)); } }
function streak(){ const days=new Set(store.get("days",[])); let n=0; const d=new Date(); if(!days.has(todayKey(d))) d.setDate(d.getDate()-1); while(days.has(todayKey(d))){ n++; d.setDate(d.getDate()-1); } return n; }
function recordStat(mode, ok){
  const st=store.get("stats",{}); const m=st[mode]||{c:0,t:0,h:[]};
  m.t++; if(ok) m.c++; m.h.push(ok?1:0); if(m.h.length>30) m.h=m.h.slice(-30); st[mode]=m; store.set("stats",st); markPracticed();
}
function recordHeat(s,f,ok){ const h=store.get("heat",{}); const k=s+":"+f; const v=h[k]||[0,0]; v[ok?0:1]++; h[k]=v; store.set("heat",h); }
const MODE_NAMES={find:"Find the note",read:"Read the staff",name:"Name the note",staff:"Staff quiz",cEar:"Chord by ear",cShape:"Name the shape",cBuild:"Build the chord",eInt:"Intervals by ear",eDeg:"Scale degrees",eMel:"Melody dictation",rTap:"Rhythm tap",rSight:"Sight-reading"};

/* =================== TODAY: lesson + dashboard =================== */
const TL = { timer:null, step:null, left:0, run:false };
function levelIndex(){ const st=store.get("plan",{}); for(let si=0; si<PLAN.length; si++){ const g=PLAN[si][1]; const done=g.filter((x,gi)=>st[si+":"+gi]).length; if(done/g.length<0.8) return si; } return PLAN.length-1; }
function dayNum(){ const d=new Date(); return Math.floor((d - new Date(d.getFullYear(),0,0))/864e5); }
function lessonPlan(){
  const lv=levelIndex(), dn=dayNum();
  const keysEasy=[0,7,2,9,4], keysAll=[0,7,2,9,4,11,5,10,3,8];
  const key = lv===0 ? keysEasy[dn%5] : keysAll[dn%keysAll.length];
  const scales = [["major","minpent"],["major","minor","minpent","majpent"],["major","dorian","mixo","harm","minor"],["lydian","phryg","dorian","mixo","harm","mel","locrian"]][lv];
  const scale=scales[dn%scales.length];
  const pos = dn%5;
  const pair = PAIRS[dn%PAIRS.length];
  const et = ETUDES.filter(e=> lv===0? e.level==="Beginner" : lv===1? e.level!=="Intermediate" : true);
  const etude = et[dn%et.length];
  const scName = SCALES.find(s=>s.id===scale).name.split(" (")[0];
  return [
    {id:"warm", min:5, title:"Warm-up", what:`Chromatic 1-2-3-4 on each string, alternate picking, metronome at ${[60,72,84,96][lv]} bpm.`, go:()=>{ ex.tempo=[60,72,84,96][lv]; prShow("metro"); }},
    {id:"fret", min:5, title:"Fretboard", what: lv===0? "Find the note: naturals, frets 0–5." : "Find the note: all 12 notes, frets 0–12.", go:()=>{ dr.mode="find"; dr.acc= lv===0?"nat":"all"; dr.range= lv===0?"5":"12"; show("drills"); renderDrillCtl(); newQ(); }},
    {id:"scale", min:10, title:"Scale", what:`${KEYNAMES[key].split("/")[0]} ${scName.toLowerCase()} (${INDIAN_SCALE[key]}), position ${pos+1}, with play order. Say the sargam aloud.`, go:()=>tryIt({go:"explorer", root:String(key), scale, pos:String(pos), panel:"finger"})},
    {id:"read", min:5, title:"Reading", what: lv===0? "Staff quiz on today's scale." : "Sight-reading in today's key.", go:()=>{ if(lv===0){ ex.root=key; ex.scale= scale==="minpent"?"minor":scale; dr.mode="staff"; dr.qsrc="explorer"; dr.quiz=null; } else { dr.mode="rSight"; dr.rkey=key; } show("drills"); renderDrillCtl(); newQ(); }},
    {id:"ear", min:5, title:"Ear training", what: lv===0? "Intervals by ear: easy set." : lv===1? "Intervals by ear: all intervals." : "Scale degrees over a drone, then melody dictation.", go:()=>{ dr.mode= lv>=2? "eDeg" : "eInt"; dr.elvl= lv===0?"easy":"all"; show("drills"); renderDrillCtl(); newQ(); }},
    {id:"chords", min:10, title:"Chords", what: lv===0? `One-minute changes: ${pair[0]} ↔ ${pair[1]}.` : `Build a progression in ${KEYNAMES[key].split("/")[0]} and play it with the scale.`, go:()=>{ if(lv===0){ dr.mode="cChange"; dr.pair=PAIRS.indexOf(pair); show("drills"); renderDrillCtl(); newQ(); } else { pb.key=key; pb.mode= ["minor","harm","dorian","phryg"].includes(scale)?"minor":"major"; prShow("prog"); } }},
    {id:"music", min:10, title:"Music", what:`Play-along: "${etude.title}" (${etude.level}). Start at 75% speed.`, go:()=>{ so.id=etude.id; so.speed=0.75; prShow("songs"); }},
  ];
}
function lessonState(){ const s=store.get("lesson",{}); if(s.day!==todayKey()) return {day:todayKey(), done:{}}; return s; }
function renderToday(){
  const box=document.getElementById("tdLesson"); if(!box) return;
  const plan=lessonPlan(), ls=lessonState(), lv=levelIndex();
  document.getElementById("tdLevel").textContent = `Level: ${PLAN[lv][0]} · tick goals in Guide → Practice planner to move up`;
  const total=plan.reduce((a,s)=>a+s.min,0), done=plan.filter(s=>ls.done[s.id]).length;
  document.getElementById("tdSummary").textContent = `${done} of ${plan.length} steps done today · about ${total} minutes`;
  document.getElementById("tdStreak").textContent = streak();
  box.innerHTML="";
  plan.forEach((s,i)=>{
    const row=document.createElement("div"); row.className="tdstep"+(ls.done[s.id]?" done":"")+(TL.step===s.id?" active":"");
    row.innerHTML=`<label class="tdcheck"><input type="checkbox" ${ls.done[s.id]?"checked":""} aria-label="Mark ${s.title} done"></label><div class="tdtxt"><div class="tdt"><span class="tdn">${i+1}</span>${s.title} <span class="tdmin">${s.min} min</span></div><div class="tdw">${s.what}</div></div>`;
    const btns=document.createElement("div"); btns.className="tdbtns";
    const go=document.createElement("button"); go.type="button"; go.className="btn"; go.textContent="Start"; go.onclick=()=>{ startStepTimer(s); s.go(); };
    btns.appendChild(go); row.appendChild(btns);
    row.querySelector("input").onchange=e=>{ const l=lessonState(); l.done[s.id]=e.target.checked; store.set("lesson",l); if(e.target.checked) markPracticed(); renderToday(); };
    box.appendChild(row);
  });
  renderDashboard();
}
function startStepTimer(s){ clearInterval(TL.timer); TL.step=s.id; TL.left=s.min*60; TL.run=true; TL.name=s.title; tickPill(); TL.timer=setInterval(()=>{ if(!TL.run) return; TL.left--; tickPill(); if(TL.left<=0){ clearInterval(TL.timer); TL.run=false; const l=lessonState(); l.done[s.id]=true; store.set("lesson",l); markPracticed(); ctx(); click(0,true); click(0.25,true); click(0.5,true); tickPill(true); renderToday(); } },1000); }
function tickPill(finished){
  const p=document.getElementById("tdPill"); if(!p) return;
  if(!TL.step){ p.hidden=true; return; } p.hidden=false;
  const m=Math.floor(Math.max(0,TL.left)/60), sec=String(Math.max(0,TL.left)%60).padStart(2,"0");
  p.querySelector(".pt").textContent = finished? `${TL.name} done ✓` : `${TL.name} · ${m}:${sec}`;
  p.querySelector(".pp").textContent = TL.run? "❚❚" : "▶";
}
function renderDashboard(){
  // calendar
  const cal=document.getElementById("tdCal"); cal.innerHTML=""; const days=new Set(store.get("days",[]));
  const d=new Date(); d.setDate(d.getDate()-34);
  for(let i=0;i<35;i++){ const k=todayKey(d); const c=document.createElement("span"); c.className="cd"+(days.has(k)?" on":"")+(k===todayKey()?" today":""); c.title=k+(days.has(k)?" · practiced":""); cal.appendChild(c); d.setDate(d.getDate()+1); }
  document.getElementById("tdDays").textContent = `${days.size} practice day${days.size===1?"":"s"} in total · current streak ${streak()}`;
  // drills table
  const st=store.get("stats",{}); const tb=document.getElementById("tdStats");
  const rows=Object.keys(MODE_NAMES).filter(k=>st[k]);
  if(!rows.length){ tb.innerHTML=`<p class="hint">No drill results yet. Every drill answer is recorded here with your accuracy and recent trend.</p>`; }
  else { tb.innerHTML=`<table class="gt"><thead><tr><th>Drill</th><th>Answers</th><th>Accuracy</th><th>Last 30</th></tr></thead><tbody>${rows.map(k=>{ const m=st[k]; const acc=Math.round(m.c/m.t*100); const spark=m.h.map((v,i)=>`<rect x="${i*5}" y="${v?2:10}" width="4" height="${v?14:6}" rx="1" fill="${v?"var(--good)":"var(--bad)"}"/>`).join(""); return `<tr><td>${MODE_NAMES[k]}</td><td>${m.t}</td><td><b>${acc}%</b></td><td><svg width="150" height="18" viewBox="0 0 150 18" role="img" aria-label="Recent answers">${spark}</svg></td></tr>`; }).join("")}</tbody></table>`; }
  // changes bests
  const cb=document.getElementById("tdChanges"); const bests=PAIRS.map(p=>[p[0]+" ↔ "+p[1], store.get("chg-"+p[0]+"-"+p[1],0)]).filter(x=>x[1]>0);
  cb.innerHTML = bests.length? bests.map(([n,v])=>`<span class="chip static">${n}: <b>${v}</b></span>`).join("") : `<span class="hint">Your best one-minute-change scores will appear here.</span>`;
  // heat map
  const heat=store.get("heat",{}); const svg=document.getElementById("tdHeat");
  if(!svg._marks) buildBoard(svg,(s,f)=>play(OPEN[s]+f));
  const marks=[]; Object.entries(heat).forEach(([k,[r,w]])=>{ const [s,f]=k.split(":").map(Number); const tot=r+w; const acc=r/tot; marks.push({s,f, fill:`hsl(${Math.round(acc*120)} 70% ${tot>=3?45:58}%)`, label: Math.round(acc*100)+"", small: tot<3}); });
  drawMarks(svg, marks);
  document.getElementById("tdHeatNote").textContent = marks.length ? "Each dot is a fret you've been tested on in Find the note and Name the note: green = mostly right, red = mostly wrong, number = % correct. Small dots have fewer than 3 answers." : "Play Find the note or Name the note to build your fretboard heat map.";
  // planner summary
  const pl=store.get("plan",{}); document.getElementById("tdPlan").innerHTML = PLAN.map(([n,g],si)=>{ const dn=g.filter((x,gi)=>pl[si+":"+gi]).length; return `<div class="tdpl"><span>${n}</span><div class="planprog"><span style="width:${Math.round(dn/g.length*100)}%"></span></div><span class="hint">${dn}/${g.length}</span></div>`; }).join("");
}

/* =================== PRACTICE TAB: panels =================== */
let prPanel = store.get("prPanel","metro");
function prShow(p){ prPanel=p; store.set("prPanel",p); show("practice"); }

/* ---------- metronome & rhythm trainer ---------- */
const TAALS = { keherwa:{n:8,marks:{0:"X",4:"0"}}, dadra:{n:6,marks:{0:"X",3:"0"}}, rupak:{n:7,marks:{0:"0",3:"1",5:"2"}}, jhaptaal:{n:10,marks:{0:"X",2:"2",5:"0",7:"3"}}, teentaal:{n:16,marks:{0:"X",4:"2",8:"0",12:"3"}} };
const mt = { beats: store.get("mtBeats",4), taal:null, sub: store.get("mtSub",1), acc:{}, gapOn:false, gapPlay:2, gapMute:2, trOn:false, trInc:4, trEvery:4, trMax:160, on:false, timer:null, next:0, beat:0, subi:0, bar:0, taps:[] };
function metClick(t, kind){
  const c=ctx(); if(!c) return; const o=c.createOscillator(), g=c.createGain();
  const f={sam:1900, accent:1600, beat:1150, khali:700, sub:900}[kind]||1150, v={sam:0.42,accent:0.36,beat:0.26,khali:0.3,sub:0.12}[kind]||0.25;
  o.frequency.value=f; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+0.002); g.gain.exponentialRampToValueAtTime(0.0001,t+(kind==="sub"?0.03:0.06));
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+0.08); live.push(o);
}
function mtBeats(){ return mt.taal? TAALS[mt.taal].n : mt.beats; }
function mtKind(b){ if(mt.taal){ const mk=TAALS[mt.taal].marks[b]; return mk==="X"?"sam": mk==="0"?"khali": mk?"accent":"beat"; } const a=mt.acc[b]; if(a==="mute") return null; if(a==="accent"||(a===undefined && b===0)) return "accent"; return "beat"; }
function renderMetro(){
  document.getElementById("mtBpm").textContent=ex.tempo; document.getElementById("mtTempo").value=ex.tempo;
  chipGroup("mtBeatChips", [2,3,4,5,6,7].map(n=>[n,n+"/4"]), mt.taal? -1 : mt.beats, v=>{ mt.beats=v; mt.taal=null; mt.acc={}; store.set("mtBeats",v); renderMetro(); });
  chipGroup("mtTaalChips", [["keherwa","Keherwa 8"],["dadra","Dadra 6"],["rupak","Rupak 7"],["jhaptaal","Jhaptaal 10"],["teentaal","Teentaal 16"]], mt.taal, v=>{ mt.taal= mt.taal===v? null : v; renderMetro(); });
  chipGroup("mtSubChips", [[1,"♩ beats"],[2,"♪♪ eighths"],[3,"triplets"],[4,"16ths"]], mt.sub, v=>{ mt.sub=v; store.set("mtSub",v); renderMetro(); });
  const L=document.getElementById("mtLights"); L.innerHTML="";
  for(let b=0;b<mtBeats();b++){ const k=mtKind(b); const d=document.createElement("button"); d.type="button"; d.className="mtl "+(k||"mute"); d.dataset.b=b;
    const mk = mt.taal? (TAALS[mt.taal].marks[b]||"") : (k==="accent"?">": k? "" : "×");
    d.innerHTML=`<span>${b+1}</span><small>${mk}</small>`; d.title= mt.taal? "Taal beat" : "Tap to cycle: normal → accent → mute";
    d.onclick=()=>{ if(mt.taal) return; const cur=mtKind(b); mt.acc[b]= cur==="beat"?"accent": cur==="accent"?"mute":"beat"; renderMetro(); };
    L.appendChild(d); }
  document.getElementById("mtGap").checked=mt.gapOn; document.getElementById("mtTr").checked=mt.trOn;
  document.getElementById("mtStart").textContent = mt.on? "■ Stop" : "▶ Start";
  document.getElementById("mtInfo").textContent = mt.taal ? `${mt.taal[0].toUpperCase()+mt.taal.slice(1)}: X = sam (strongest), 0 = khali (soft, lower click), numbers = tali (accents).` : `${mt.beats} beats per bar${mt.sub>1? `, ${["","","eighths","triplets","sixteenths"][mt.sub]} clicked softly`:""}. Tap a beat light to accent or mute it.`;
}
function mtSchedule(){
  const c=ctx(); const spb=60/ex.tempo;
  while(mt.next < c.currentTime+0.12){
    const b=mt.beat, s=mt.subi, nb=mtBeats();
    const muted = mt.gapOn && (mt.bar % (mt.gapPlay+mt.gapMute)) >= mt.gapPlay;
    if(!muted){ if(s===0){ const k=mtKind(b); if(k) metClick(mt.next, k); } else metClick(mt.next,"sub"); }
    if(s===0){ const t=mt.next, bar=mt.bar; setTimeout(()=>{ document.querySelectorAll(".mtl").forEach((el,i)=>el.classList.toggle("now", i===b)); const st=document.getElementById("mtState"); if(st) st.textContent = `Bar ${bar+1}${muted? " · silent bar: keep counting!" : ""}`; }, Math.max(0,(t-c.currentTime)*1000)); }
    mt.next += spb/mt.sub; mt.subi++;
    if(mt.subi>=mt.sub){ mt.subi=0; mt.beat++; if(mt.beat>=nb){ mt.beat=0; mt.bar++;
      if(mt.trOn && mt.bar % mt.trEvery===0 && ex.tempo<mt.trMax){ ex.tempo=Math.min(mt.trMax, ex.tempo+mt.trInc); store.set("tempo",ex.tempo); const tv=document.getElementById("mtBpm"); if(tv){ tv.textContent=ex.tempo; document.getElementById("mtTempo").value=ex.tempo; } }
    } }
  }
}
function mtStart(){ stopPlayback(); const c=ctx(); if(!c) return; mt.on=true; mt.beat=0; mt.subi=0; mt.bar=0; mt.next=c.currentTime+0.1; mt.timer=setInterval(mtSchedule,25); mtSchedule(); renderMetro(); markPracticed(); }
function mtStop(){ mt.on=false; clearInterval(mt.timer); document.querySelectorAll(".mtl").forEach(el=>el.classList.remove("now")); const st=document.getElementById("mtState"); if(st) st.textContent=""; if(document.getElementById("mtStart")) document.getElementById("mtStart").textContent="▶ Start"; }

/* ---------- progression builder ---------- */
const pb = { key: store.get("pbKey",7), mode: store.get("pbMode","major"), seq: store.get("pbSeq",[]), bars:1, on:false, timer:null, next:0, bar:0, cur:-1, shapes: store.get("pbShapes",null) };
const Q2T={maj:"maj",min:"min",dim:"dim",aug:"aug"};
function romanFor(r,t,key){
  const s=mod(r-key,12); const base=["I","♭II","II","♭III","III","IV","♯IV","V","♭VI","VI","♭VII","VII"][s];
  const low=["min","m7","dim","m7b5","dim7","m6"].includes(t);
  return (low? base.toLowerCase() : base) + ({maj:"",min:"","7":"7",maj7:"maj7",m7:"7",dim:"°",aug:"+",m7b5:"ø7",dim7:"°7",sus2:"sus2",sus4:"sus4","6":"6",m6:"6",add9:"add9","9":"9","5":"5"}[t]||"");
}
function keyName(r,t,keyPc,mode){
  const info=scaleInfo(keyPc, mode==="minor"?"minor":"major"); const n=info.notes.find(x=>x.pc===r);
  const root = n? nname(n) : (info.flats? FLAT : SHARP)[r];
  return root + CT[t].sym;
}
function pbName(c){ return keyName(c.r,c.t,pb.key,pb.mode); }
function pbPalette(){
  const info=scaleInfo(pb.key, pb.mode==="major"?"major":"minor"), chords=chordsOf(info), base=info.notes;
  const tri=chords.map(c=>({r:c.notes[0].pc, t:Q2T[c.q]||"maj"}));
  const sev=chords.map((c,i)=>{ const s=base[(i+6)%7]; const sv=mod(s.pc-c.notes[0].pc,12); const t= c.q==="maj"&&sv===11?"maj7": c.q==="maj"&&sv===10?"7": c.q==="min"&&sv===10?"m7": c.q==="dim"&&sv===10?"m7b5":"7"; return {r:c.notes[0].pc,t}; });
  const k=pb.key; let extra;
  if(pb.mode==="major") extra=[{r:mod(k+9,12),t:"7",lab:"V7/ii"},{r:mod(k+11,12),t:"7",lab:"V7/iii"},{r:k,t:"7",lab:"V7/IV"},{r:mod(k+2,12),t:"7",lab:"V7/V"},{r:mod(k+4,12),t:"7",lab:"V7/vi"},{r:mod(k+5,12),t:"min",lab:"iv (borrowed)"},{r:mod(k+8,12),t:"maj",lab:"♭VI (borrowed)"},{r:mod(k+10,12),t:"maj",lab:"♭VII (borrowed)"},{r:mod(k+3,12),t:"maj",lab:"♭III (borrowed)"},{r:mod(k+7,12),t:"sus4",lab:"Vsus4"}];
  else extra=[{r:mod(k+7,12),t:"maj",lab:"V (harmonic minor)"},{r:mod(k+7,12),t:"7",lab:"V7 (harmonic minor)"},{r:mod(k+11,12),t:"dim7",lab:"vii°7 (harmonic minor)"},{r:mod(k+5,12),t:"maj",lab:"IV (Dorian)"},{r:mod(k+2,12),t:"min",lab:"ii (melodic minor)"},{r:mod(k+1,12),t:"maj",lab:"♭II (Neapolitan)"}];
  return {tri, sev, extra};
}
const PB_PRESETS = { major:[["I–V–vi–IV",[0,4,5,3]],["I–vi–IV–V",[0,5,3,4]],["vi–IV–I–V",[5,3,0,4]],["ii–V–I",[1,4,0]],["I–IV–V–I",[0,3,4,0]]], minor:[["i–VI–VII–i",[0,5,6,0]],["i–iv–v–i",[0,3,4,0]],["i–VII–VI–VII",[0,6,5,6]],["i–VI–III–VII",[0,5,2,6]]] };
function pbAdd(c){ if(pb.seq.length>=16) return; pb.seq.push({r:c.r,t:c.t}); store.set("pbSeq",pb.seq); ctx(); strum(CT[c.t].ints.map(i=>mod(c.r+i,12)), 0); renderProg(); }
function renderProg(){
  chipGroup("pbKeyChips", KEYNAMES.map((k,i)=>[i,k.split("/")[0]]), pb.key, v=>{ const d=v-pb.key; pb.seq=pb.seq.map(c=>({r:mod(c.r+d,12),t:c.t})); pb.key=v; store.set("pbKey",v); store.set("pbSeq",pb.seq); renderProg(); });
  chipGroup("pbModeChips", [["major","Major key"],["minor","Minor key"]], pb.mode, v=>{ pb.mode=v; store.set("pbMode",v); renderProg(); });
  chipGroup("pbBarsChips", [[1,"1 bar"],[2,"2 bars"]], pb.bars, v=>{ pb.bars=v; renderProg(); });
  const pal=pbPalette();
  const mk=(id, list)=>{ const box=document.getElementById(id); box.innerHTML=""; list.forEach(c=>{ const b=document.createElement("button"); b.type="button"; b.className="chord "+(["maj","7","maj7","aug","sus4"].includes(c.t)?"maj":["min","m7"].includes(c.t)?"min":""); b.innerHTML=`<span class="rn">${c.lab||romanFor(c.r,c.t,pb.key)}</span><span class="cn">${pbName(c)}</span>`; b.onclick=()=>pbAdd(c); box.appendChild(b); }); };
  mk("pbTri", pal.tri); mk("pbSev", pal.sev); mk("pbExtra", pal.extra);
  const pre=document.getElementById("pbPresets"); pre.innerHTML="";
  PB_PRESETS[pb.mode].forEach(([n,idx])=>{ const b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=n; b.onclick=()=>{ pb.seq=idx.map(i=>({r:pal.tri[i].r,t:pal.tri[i].t})); store.set("pbSeq",pb.seq); renderProg(); }; pre.appendChild(b); });
  // sequence
  const sq=document.getElementById("pbSeq"); sq.innerHTML="";
  if(!pb.seq.length) sq.innerHTML=`<p class="hint">Tap chords above (or a preset) to build a progression of up to 16 chords.</p>`;
  pb.seq.forEach((c,i)=>{ const card=document.createElement("div"); card.className="chord seqc"+(pb.on&&pb.cur===i?" now":"");
    card.innerHTML=`<span class="rn">${romanFor(c.r,c.t,pb.key)}</span><span class="cn">${pbName(c)}</span><span class="seqbtns"><button type="button" aria-label="Move left">◀</button><button type="button" aria-label="Remove">×</button><button type="button" aria-label="Move right">▶</button></span>`;
    const [l,x,r]=card.querySelectorAll("button");
    l.onclick=()=>{ if(i>0){ [pb.seq[i-1],pb.seq[i]]=[pb.seq[i],pb.seq[i-1]]; store.set("pbSeq",pb.seq); renderProg(); } };
    r.onclick=()=>{ if(i<pb.seq.length-1){ [pb.seq[i+1],pb.seq[i]]=[pb.seq[i],pb.seq[i+1]]; store.set("pbSeq",pb.seq); renderProg(); } };
    x.onclick=()=>{ pb.seq.splice(i,1); store.set("pbSeq",pb.seq); renderProg(); };
    sq.appendChild(card); });
  document.getElementById("pbPlay").textContent = pb.on? "■ Stop" : "▶ Play loop";
  // shapes
  const sh=document.getElementById("pbShapes"); sh.innerHTML=""; const seen=new Set();
  pb.seq.forEach(c=>{ const k=c.r+":"+c.t; if(seen.has(k)) return; seen.add(k); const v=voicings(c.r,c.t)[0]; if(!v) return; const b=document.createElement("button"); b.type="button"; b.className="shapebtn"; b.appendChild(chordBox(v,{rootPc:c.r,title:pbName(c)})); b.onclick=()=>strumV(v); sh.appendChild(b); });
  // scales
  const kn=KEYNAMES[pb.key].split("/")[0];
  const diat=new Set(pal.tri.map(c=>c.r+":"+c.t).concat(pal.sev.map(c=>c.r+":"+c.t)));
  const lines=[`<li><b>Whole progression:</b> ${kn} ${pb.mode==="major"?"major":"natural minor"} and ${kn} ${pb.mode==="major"?"major":"minor"} pentatonic.</li>`];
  const odd=[]; pb.seq.forEach(c=>{ const k=c.r+":"+c.t; if(diat.has(k) || odd.find(o=>o.k===k)) return; odd.push({k,c}); });
  odd.forEach(({c})=>{ const nm=pbName(c), rn=nm.replace(CT[c.t].sym,"");
    const tip = c.t==="7"? `${rn} Mixolydian, or the harmonic minor of the chord it resolves to (${KEYNAMES[mod(c.r+5,12)].split("/")[0]})` : c.t==="dim7"? `${KEYNAMES[mod(pb.key,12)].split("/")[0]} harmonic minor` : ["min","m7"].includes(c.t)? `${rn} Dorian or ${rn} minor pentatonic` : `${rn} major pentatonic or ${rn} Lydian`;
    lines.push(`<li><b>Over ${nm}</b> (outside the key): ${tip}; or simply target its notes ${CT[c.t].ints.map(i=>nname(chordSpell(c.r,c.t).find(x=>x.pc===mod(c.r+i,12)))).join(" ")}.</li>`); });
  document.getElementById("pbScales").innerHTML=lines.join("");
  document.getElementById("pbScaleBtn").onclick=()=>tryIt({go:"explorer", root:String(pb.key), scale: pb.mode==="major"?"major":"minor", panel:"backing"});
  // capo
  const capo=[]; [0,9,7,4,2].forEach(sk=>{ const n=mod(pb.key-sk,12); if(n<=7) capo.push({sk,n}); });
  capo.sort((a,b)=>a.n-b.n);
  document.getElementById("pbCapo").innerHTML = capo.map(({sk,n})=>`<tr><td>${n===0?"No capo":"Capo "+n}</td><td>${KEYNAMES[sk]} shapes</td><td>${pb.seq.length? pb.seq.map(c=>keyName(mod(c.r-n,12),c.t,sk,pb.mode==="minor"?"major":"major")).join(" – ") : "—"}</td></tr>`).join("");
  // saved
  const sv=store.get("pbSaved",[]); const sl=document.getElementById("pbSaved"); sl.innerHTML="";
  sv.forEach((p,i)=>{ const row=document.createElement("div"); row.className="pbsaved"; const b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=p.name; b.onclick=()=>{ pb.key=p.key; pb.mode=p.mode; pb.seq=p.seq; store.set("pbKey",pb.key); store.set("pbMode",pb.mode); store.set("pbSeq",pb.seq); renderProg(); };
    const del=document.createElement("button"); del.type="button"; del.className="chip"; del.textContent="Delete"; del.onclick=()=>{ const s2=store.get("pbSaved",[]); s2.splice(i,1); store.set("pbSaved",s2); renderProg(); }; row.append(b,del); sl.appendChild(row); });
  if(!sv.length) sl.innerHTML=`<span class="hint">Saved progressions appear here.</span>`;
}
function pbBar(c, t){ const pcs=CT[c.t].ints.map(i=>mod(c.r+i,12)), beat=60/ex.tempo; for(let b=0;b<4;b++){ const tb=t+b*beat; if(b===0||b===2){ const bass=40+mod(c.r-4,12); play(b===0?bass:(bass+7<=52?bass+7:bass-5), tb-ctx().currentTime, 0.34); } const up=pcs.map(pc=>52+mod(pc-4,12)).sort((x,y)=>x-y); up.forEach((m,k)=>play(m, tb-ctx().currentTime+0.012+k*0.016, b===0?0.24:0.15)); if(document.getElementById("clickOn").checked) click(tb-ctx().currentTime, b===0); } }
function pbTick(){ if(!pb.on) return; const c=ctx(); const beat=60/ex.tempo;
  while(pb.next < c.currentTime+0.5){ const idx=Math.floor(pb.bar/pb.bars)%pb.seq.length; pbBar(pb.seq[idx], pb.next); const t=pb.next; setTimeout(()=>{ if(!pb.on) return; pb.cur=idx; document.querySelectorAll("#pbSeq .seqc").forEach((el,i)=>el.classList.toggle("now",i===idx)); }, Math.max(0,(t-c.currentTime)*1000)); pb.next+=4*beat; pb.bar++; }
  pb.timer=setTimeout(pbTick,120); }
function pbStart(){ if(!pb.seq.length) return; stopPlayback(); const c=ctx(); if(!c) return; pb.on=true; pb.bar=0; pb.next=c.currentTime+0.15; pbTick(); document.getElementById("pbPlay").textContent="■ Stop"; markPracticed(); }
function pbStop(){ pb.on=false; clearTimeout(pb.timer); pb.cur=-1; document.querySelectorAll("#pbSeq .seqc").forEach(el=>el.classList.remove("now")); const b=document.getElementById("pbPlay"); if(b) b.textContent="▶ Play loop"; }

/* ---------- practice songs ---------- */
const so = { id: store.get("soId","first"), speed:1, mode:"both", on:false, timers:[], cur:-1, loop:false };
function etude(){ return ETUDES.find(e=>e.id===so.id)||ETUDES[0]; }
function etNotes(e){ const out=[]; e.bars.forEach(([ch,str],bi)=>str.split(" ").forEach((tok,k)=>{ const n=parseNote(tok); const sound=NATPC[n.letter]+n.acc+12*(n.oct+1)-12; out.push({...n, midi:sound, bar:bi, k, chord:ch}); })); return out; }
function renderSongs(){
  const list=document.getElementById("soList"); list.innerHTML="";
  ETUDES.forEach(e=>{ const b=document.createElement("button"); b.type="button"; b.className="socard"; b.setAttribute("aria-pressed",String(e.id===so.id));
    b.innerHTML=`<span class="st">${e.title}</span><span class="sl">${e.level} · ${KEYNAMES[e.root].split("/")[0]} ${SCALES.find(s=>s.id===e.scale).name.split(" (")[0].toLowerCase()} · ${e.rhythm==="q"?"quarters":"eighths"} · ${e.tempo} bpm</span>`;
    b.onclick=()=>{ soStop(); so.id=e.id; store.set("soId",e.id); renderSongs(); }; list.appendChild(b); });
  const e=etude(), info=scaleInfo(e.root, e.scale), notes=etNotes(e);
  document.getElementById("soTitle").textContent=e.title;
  document.getElementById("soAbout").textContent=e.about + ` Position ${e.pos===1?"I (open)":e.pos}. Indian scale: Sa on ${INDIAN_SCALE[e.root]}.`;
  document.getElementById("soChords").textContent = "Chords: | " + e.bars.map(b=>chName(b[0][0],b[0][1])).join(" | ") + " |";
  chipGroup("soSpeedChips", [[0.5,"50%"],[0.75,"75%"],[0.9,"90%"],[1,"100%"]], so.speed, v=>{ so.speed=v; renderSongs(); });
  chipGroup("soModeChips", [["both","Melody + chords"],["chords","Chords only (you play the melody)"],["melody","Melody only"]], so.mode, v=>{ so.mode=v; renderSongs(); });
  document.getElementById("soTempo").textContent = Math.round(e.tempo*so.speed);
  const staffNotes=notes.map((n,i)=>{ const pl=placeIn(n.midi, e.pos); return {letter:n.letter, oct:n.oct, acc:n.acc, label: ex.labels==="sar"? SAR[mod(n.midi-e.root,12)] : LETTERS[n.letter]+accStr(n.acc), sub: pl? `${pl.s}·${pl.f}` : "", hl: i===so.cur, color: mod(n.midi,12)===e.root? "var(--accent)":null, onClick:()=>play(n.midi)}; });
  const box=document.getElementById("soStaff"); box.innerHTML="";
  box.appendChild(staffRun(staffNotes, info, {rhythm:e.rhythm, counts:true, where:true, capLabel: ex.labels==="sar"?"sargam":"note"}));
  chipGroup("soLabChips", [["name","Note names"],["sar","Sargam"]], ex.labels==="sar"?"sar":"name", v=>{ ex.labels= v==="sar"?"sar":"name"; store.set("labels",ex.labels); renderSongs(); });
  document.getElementById("soPlay").textContent = so.on? "■ Stop" : "▶ Play along";
  document.getElementById("soLoop").checked=so.loop;
}
function soStart(){
  stopPlayback(); const c=ctx(); if(!c) return; so.on=true; markPracticed();
  const e=etude(), notes=etNotes(e), bpm=e.tempo*so.speed, beat=60/bpm, nd=e.rhythm==="q"?beat:beat/2, perBar=e.rhythm==="q"?4:8, lead=4*beat;
  for(let b=0;b<4;b++) click(b*beat, b===0);
  notes.forEach((n,i)=>{ const t=lead+i*nd;
    if(so.mode!=="chords") play(n.midi, t, 0.55);
    if(n.k===0 && so.mode!=="melody"){ const [r,ty]=n.chord; const pcs=CT[ty].ints.map(x=>mod(r+x,12)); for(let b=0;b<4;b++){ const tb=t+b*beat; if(b===0) play(40+mod(r-4,12), tb, 0.3); pcs.map(pc=>52+mod(pc-4,12)).sort((x,y)=>x-y).forEach((m,k)=>play(m, tb+0.01+k*0.015, b===0?0.2:0.12)); } }
    if(document.getElementById("clickOn").checked && n.k% (perBar/4)===0) click(t, n.k===0);
    so.timers.push(setTimeout(()=>{ if(!so.on) return; so.cur=i; renderSongs(); }, t*1000)); });
  const end=(lead+notes.length*nd)*1000+300;
  so.timers.push(setTimeout(()=>{ so.cur=-1; so.on=false; if(so.loop){ soStart(); } else renderSongs(); }, end));
  renderSongs();
}
function soStop(){ so.on=false; so.timers.forEach(clearTimeout); so.timers=[]; so.cur=-1; stopAll(); }

/* =================== EAR & READING DRILLS =================== */
const IVL=[["m2",1,"Sa–re"],["M2",2,"Sa–Re"],["m3",3,"Sa–ga"],["M3",4,"Sa–Ga"],["P4",5,"Sa–Ma"],["TT",6,"Sa–Ma♯"],["P5",7,"Sa–Pa"],["m6",8,"Sa–dha"],["M6",9,"Sa–Dha"],["m7",10,"Sa–ni"],["M7",11,"Sa–Ni"],["P8",12,"Sa–Sa'"]];
const IVL_LONG={m2:"Minor 2nd",M2:"Major 2nd",m3:"Minor 3rd",M3:"Major 3rd",P4:"Perfect 4th",TT:"Tritone",P5:"Perfect 5th",m6:"Minor 6th",M6:"Major 6th",m7:"Minor 7th",M7:"Major 7th",P8:"Octave"};
dr.elvl=store.get("elvl","easy"); dr.edir=store.get("edir","up"); dr.edeg=store.get("edeg","7"); dr.elen=store.get("elen",4); dr.rkey=store.get("rkey",0); dr.rdiv=store.get("rdiv",8);
const EAR_MODES=["eInt","eDeg","eMel"], RD_MODES=["rTap","rSight"];
function droneShort(root){ const sa=48+mod(root,12)-(mod(root,12)>4?12:0); [sa, sa+7, sa+12].forEach((m,i)=>play(m, i*0.05, 0.3)); return sa; }
function earQ(){
  const box=document.getElementById("chordDrillBox"); box.innerHTML=""; const pad=document.getElementById("optPad");
  pad.hidden=true; document.getElementById("staffDrill").hidden=true; document.getElementById("namepad").hidden=true; document.getElementById("changeBox").hidden=true;
  drawMarks(boardDr, []); ctx();
  if(dr.mode==="eInt"){
    const set = dr.elvl==="easy" ? IVL.filter(x=>["M2","M3","P4","P5","P8","m3"].includes(x[0])) : IVL;
    const iv=set[rnd(set.length)], low=48+rnd(12), dir= dr.edir==="mix"? ["up","down","together"][rnd(3)] : dr.edir;
    const a= dir==="down"? low+iv[1] : low, b= dir==="down"? low : low+iv[1];
    const hear=()=>{ if(dir==="together"){ play(a,0,0.5); play(b,0,0.5); } else { play(a,0,0.55); play(b,0.7,0.55); } };
    dr.eq={iv, a, b}; hear();
    document.getElementById("prompt").innerHTML=`Name the <b>interval</b> (${dir==="together"?"played together":dir==="down"?"falling":"rising"})`;
    document.getElementById("drillHint").textContent="Think in sargam: Sa–Ga is a major 3rd, Sa–Pa a perfect 5th. Hum both notes if it helps.";
    pad.hidden=false;
    optButtons(set.map(x=>({id:x[0], label:`${IVL_LONG[x[0]]}`})), (o,btn)=>{
      if(dr.locked) return;
      if(o.id===iv[0]){ dr.locked=true; score(true); setFb(`Yes: ${IVL_LONG[iv[0]]} (${iv[2]}), ${iv[1]} frets.`,"ok"); const s=[6,5,4,3,2,1].find(st=>a-OPEN[st]>=0 && a-OPEN[st]<=12); drawMarks(boardDr,[ {s,f:a-OPEN[s],cls:"root",label:"1"} ].concat((()=>{ for(let st=s; st>=1; st--){ const f=b-OPEN[st]; if(f>=0&&f<=17) return [{s:st,f,cls:"note",label:iv[0]}]; } return []; })())); setTimeout(newQ,1500); }
      else { score(false); btn.disabled=true; setFb(`Not a ${IVL_LONG[o.id].toLowerCase()}. Listen again.`,"no"); hear(); }
    }, {label:"▶ Hear again", fn:hear});
  } else if(dr.mode==="eDeg"){
    const root=rnd(12), degs = dr.edeg==="7" ? [0,2,4,5,7,9,11] : [...Array(12).keys()];
    const iv=degs[rnd(degs.length)], sa=48+mod(root,12)-(mod(root,12)>4?12:0), target=sa+iv+(Math.random()<0.3?12:0);
    const hear=()=>{ droneShort(root); play(target, 1.1, 0.6); };
    dr.eq={root, iv, target}; hear();
    document.getElementById("prompt").innerHTML=`Sa is ${KEYNAMES[root].split("/")[0]} (${INDIAN_SCALE[root]}). Which <b>swara</b> follows the drone?`;
    document.getElementById("drillHint").textContent="Hear the note against Sa: does it want to rise or fall? Ni pulls up to Sa, Ma falls to Ga, Pa is stable.";
    pad.hidden=false;
    optButtons(degs.map(d=>({id:d, label:SAR[d]})), (o,btn)=>{
      if(dr.locked) return;
      if(o.id===iv){ dr.locked=true; score(true); setFb(`Yes: ${SAR[iv]} (degree ${DEG[iv]}), ${nname(scaleInfo(root,"major").notes[0])} → ${(isNat(target%12)?SHARP:FLAT)[target%12]}.`,"ok"); setTimeout(newQ,1500); }
      else { score(false); btn.disabled=true; setFb(`Not ${SAR[o.id]}. Listen again.`,"no"); hear(); }
    }, {label:"▶ Hear again", fn:hear});
  } else if(dr.mode==="eMel"){
    const info=scaleInfo(0,"major"), sa=48; const pool=[0,2,4,5,7,9,11,12];
    const seq=[sa]; for(let i=1;i<dr.elen;i++){ let prev=seq[i-1]-sa, cand=pool.filter(p=>Math.abs(p-prev)<=5 && p!==prev); seq.push(sa+cand[rnd(cand.length)]); }
    const hear=()=>seq.forEach((m,i)=>play(m, i*0.55, 0.55));
    dr.eq={seq, i:1, marks:[]}; hear();
    const s0=5, f0=3; dr.eq.marks.push({s:s0,f:f0,cls:"root",label:"Sa"}); drawMarks(boardDr, dr.eq.marks);
    document.getElementById("prompt").innerHTML=`Melody dictation: <b>${dr.elen} notes</b> in C major, starting on Sa (C, string 5 fret 3). Tap notes 2–${dr.elen} on the fretboard`;
    document.getElementById("drillHint").textContent="Any octave is accepted. Sing the phrase first, then find each note by step from Sa.";
    pad.hidden=false; optButtons([], ()=>{}, {label:"▶ Hear again", fn:hear});
  } else if(dr.mode==="rTap"){
    const n=dr.rdiv; let hits;
    do{ hits=[...Array(n)].map((_,i)=> i===0 ? "x" : (Math.random()< (n===8?0.45:0.35) ? "x":".")).join(""); } while(hits.split("x").length-1<3);
    dr.eq={hits, n, taps:[], t0:0, active:false};
    const el0=document.createElement("div"); el0.className="gfig"; el0.dataset.fig="rgrid"; el0.dataset.steps=String(n); el0.dataset.hits=hits; el0.dataset.label="Press Play to hear it first."; box.appendChild(el0); figRgrid(el0);
    document.getElementById("prompt").innerHTML=`Tap this rhythm in time: one bar of count-in, then <b>tap</b>`;
    document.getElementById("drillHint").textContent="Press Start, listen to 4 clicks, then tap the big button (or the space bar) on every ● for one bar. The click continues so you can stay in time.";
    pad.hidden=false;
    const startTap=()=>{ const c=ctx(); const beat=60/ex.tempo; const t0=c.currentTime+0.1; for(let b=0;b<8;b++) click(t0+b*beat-c.currentTime, b%4===0); dr.eq.t0=t0+4*beat; dr.eq.taps=[]; dr.eq.active=true; setFb("Count-in… tap from the next bar.",""); setTimeout(()=>finishTap(), (4*beat+4*beat+0.6)*1000+100); };
    optButtons([{id:"tap",label:"● TAP"}], ()=>{ if(!dr.eq.active) return; dr.eq.taps.push(ctx().currentTime); }, {label:"▶ Start", fn:startTap});
    const tapBtn=pad.querySelector(".chip"); tapBtn.classList.add("tapbig");
  } else if(dr.mode==="rSight"){
    const key=dr.rkey, info=scaleInfo(key,"major"); const win=positions(info.parent)[rnd(3)];
    const box2=[]; for(let s=6;s>=1;s--) for(let f=Math.max(0,win.a);f<=win.b;f++){ const m=OPEN[s]+f; if(info.notes.some(n=>n.pc===m%12) && !box2.includes(m)) box2.push(m); }
    box2.sort((a,b)=>a-b); const lowIdx=Math.floor(box2.length*0.25), hiIdx=Math.floor(box2.length*0.85);
    const pool=box2.slice(lowIdx,hiIdx+1); let idx=rnd(pool.length); const seq=[pool[idx]];
    for(let i=1;i<6;i++){ idx=Math.max(0,Math.min(pool.length-1, idx+[-2,-1,-1,1,1,2][rnd(6)])); seq.push(pool[idx]); }
    dr.eq={seq, i:0, info, win, marks:[]};
    renderSight();
    document.getElementById("prompt").innerHTML=`Sight-read: play these notes in order (${nname(info.notes[0])} major, around frets ${win.a}–${win.b})`;
    document.getElementById("drillHint").textContent="Read the key signature first. Exact octave required: tap the fretboard, any string. The highlighted note is next.";
  }
  dr.start=performance.now();
}
function renderSight(){
  const q=dr.eq, sd=document.getElementById("staffDrill"); sd.hidden=false; sd.innerHTML="";
  const notes=q.seq.map((m,i)=>{ const n=q.info.notes.find(x=>x.pc===m%12); const oct=Math.floor((m+12-n.acc)/12)-1; return {letter:n.letter, oct, acc:n.acc, label: i<q.i? nname(n) : "", hl: i===q.i, color: i<q.i? "var(--good)":null}; });
  sd.appendChild(staffRun(notes, q.info, {rhythm:"q", label:"Sight-reading exercise"}));
}
function finishTap(){
  const q=dr.eq; if(!q || !q.active) return; q.active=false;
  const beat=60/ex.tempo, step=4*beat/q.n; const expect=[]; q.hits.split("").forEach((h,i)=>{ if(h==="x") expect.push(q.t0+i*step); });
  const tol=Math.min(0.12, step*0.45); let good=0; const used=new Set(); const errs=[];
  expect.forEach(t=>{ let best=-1, bd=9; q.taps.forEach((tp,j)=>{ if(used.has(j)) return; const d=Math.abs(tp-t); if(d<bd){ bd=d; best=j; } }); if(best>=0 && bd<=tol){ good++; used.add(best); errs.push(q.taps[best]-t); } });
  const extra=q.taps.length-used.size; const ok = good===expect.length && extra===0;
  score(ok);
  const avg=errs.length? Math.round(errs.reduce((a,b)=>a+b,0)/errs.length*1000):0;
  setFb(ok? `Spot on: ${good}/${expect.length} hits in time (average ${Math.abs(avg)} ms ${avg<0?"early":"late"}).` : `${good}/${expect.length} hits in time${extra>0?`, ${extra} extra tap${extra>1?"s":""}`:""}${errs.length?`, average ${Math.abs(avg)} ms ${avg<0?"early":"late"}`:""}. Press Start to try again, or Skip for a new rhythm.`, ok?"ok":"no");
  if(ok) setTimeout(newQ,1800);
}
function earBoardClick(s,f){
  const q=dr.eq; if(!q || dr.locked) return; const m=OPEN[s]+f;
  if(dr.mode==="eMel"){
    const want=q.seq[q.i];
    if(m%12===want%12){ q.marks.push({s,f,cls:"note",label:String(q.i+1)}); q.i++; drawMarks(boardDr,q.marks);
      if(q.i>=q.seq.length){ dr.locked=true; score(true); setFb(`Correct: ${q.seq.map(x=>SAR[mod(x-48,12)]).join(" ")}.`,"ok"); setTimeout(newQ,1800); } else setFb(`Note ${q.i} right. ${q.seq.length-q.i} to go.`,"ok"); }
    else { score(false); setFb(`Not that one: note ${q.i+1} is different. Listen again.`,"no"); drawMarks(boardDr, q.marks.concat([{s,f,cls:"bad",small:true}])); }
  } else if(dr.mode==="rSight"){
    const want=q.seq[q.i];
    if(m===want){ q.marks.push({s,f,cls:"good",label:(isNat(m%12)?SHARP:FLAT)[m%12]}); q.i++; drawMarks(boardDr,q.marks); renderSight();
      if(q.i>=q.seq.length){ dr.locked=true; score(true); setFb("All six notes read correctly.","ok"); setTimeout(newQ,1500); } }
    else { score(false); const msg = m%12===want%12 ? `Right note, wrong octave (${m>want?"too high":"too low"}).` : `That's ${(isNat(m%12)?SHARP:FLAT)[m%12]}. Check the key signature and count from a landmark line.`; setFb(msg,"no"); }
  }
}

/* =================== EXPLORER: arpeggios & intervals =================== */
ex.arp = {on:false, mode: store.get("arpMode","arp"), deg:0, seventh:false, ivl:4};
function arpTones(info){
  const chords=chordsOf(info); const c=chords[ex.arp.deg] || chords[0];
  let base=info.notes.length===7? info.notes : scaleInfo(info.root, info.sc.k===5?"minor":"major").notes;
  const tones=[...c.notes]; if(ex.arp.seventh) tones.push(base[(ex.arp.deg+6)%7]);
  const labs=tones.map(t=>{ const iv=mod(t.pc-tones[0].pc,12); return {0:"R",3:"♭3",4:"3",6:"♭5",7:"5",8:"♯5",9:"6",10:"♭7",11:"7"}[iv]||String(iv); });
  return {c, tones, labs};
}
function arpEmphasis(marks, info){
  if(!ex.arp.on) return marks;
  const win = ex.pos==="all"? {a:0,b:FRETS} : positions(info.parent)[ex.pos];
  const inWin=f=> ex.pos==="all" ? f<=FRETS : (f>=win.a && f<=win.b && !(f===0 && win.a>0));
  if(ex.arp.mode==="arp"){
    const {tones, labs}=arpTones(info); const pcs=tones.map(t=>t.pc);
    return marks.map(m=>{ const pc=(OPEN[m.s]+m.f)%12, k=pcs.indexOf(pc); if(k<0) return {...m, dim:true}; return {...m, label:labs[k], cls:k===0?"root":"note"}; });
  }
  const root=info.notes[0].pc, tgt=mod(root+ex.arp.ivl,12), out=[];
  for(let s=1;s<=6;s++) for(let f=0;f<=FRETS;f++){ if(!inWin(f)) continue; const pc=(OPEN[s]+f)%12;
    if(pc===root) out.push({s,f,cls:"root",label:"Sa", pc: ex.rings? pc:null});
    else if(pc===tgt) out.push({s,f,cls:"note",label:IVL.find(x=>x[1]===ex.arp.ivl)[0], pc: ex.rings? pc:null}); }
  return out;
}
function renderArpPanel(info){
  const box=document.getElementById("pp-arp"); if(!box || box.hidden) return;
  chipGroup("arpModeChips", [["arp","Chord arpeggios"],["ivl","Interval shapes"]], ex.arp.mode, v=>{ ex.arp.mode=v; store.set("arpMode",v); renderEx(); });
  const chords=chordsOf(info);
  document.getElementById("arpArpRow").hidden = ex.arp.mode!=="arp"; document.getElementById("arpIvlRow").hidden = ex.arp.mode!=="ivl";
  if(ex.arp.mode==="arp"){
    const cb=document.getElementById("arpDegChips"); cb.innerHTML="";
    chords.forEach((c,i)=>{ const b=document.createElement("button"); b.type="button"; b.className="chord "+(c.q==="maj"?"maj":c.q==="min"?"min":""); b.setAttribute("aria-pressed",String(i===ex.arp.deg)); b.innerHTML=`<span class="rn">${c.rn}${ex.arp.seventh?"7":""}</span><span class="cn">${c.name}</span>`; b.onclick=()=>{ ex.arp.deg=i; renderEx(); }; cb.appendChild(b); });
    document.getElementById("arp7").checked=ex.arp.seventh;
    const {tones,labs}=arpTones(info);
    document.getElementById("arpInfo").textContent = `Arpeggio of ${chords[ex.arp.deg].name}${ex.arp.seventh?" with its 7th":""}: ${tones.map((t,k)=>`${nname(t)} (${labs[k]})`).join(", ")}. Bright dots are chord tones; dimmed dots are the other scale notes in this ${ex.pos==="all"?"view":"position"}. Land on these notes when this chord plays.`;
  } else {
    chipGroup("arpIvlChips", IVL.map(x=>[x[1], x[0]]), ex.arp.ivl, v=>{ ex.arp.ivl=v; renderEx(); });
    const iv=IVL.find(x=>x[1]===ex.arp.ivl);
    document.getElementById("arpInfo").textContent = `${IVL_LONG[iv[0]]} (${iv[1]} frets, ${iv[2]}): every Sa (${nname(info.notes[0])}) in this ${ex.pos==="all"?"view":"position"} and the note a ${IVL_LONG[iv[0]].toLowerCase()} above it. Notice the shape repeats: same fret pattern on every string pair except across G–B, where it shifts one fret.`;
  }
}
function playArp(){
  const info=scaleInfo(ex.root, ex.scale);
  const ms=arpEmphasis(exMarks(info,null), info).filter(m=>!m.dim && m.cls!=="other");
  const seen=new Set(); const order=ms.map(m=>({...m, midi:OPEN[m.s]+m.f})).sort((a,b)=>a.midi-b.midi||b.s-a.s).filter(m=>{ if(seen.has(m.midi)) return false; seen.add(m.midi); return true; });
  const path=turnAround(order).slice(0, 42);
  stopPlayback(); ctx(); const d=60/ex.tempo/2;
  path.forEach((m,i)=>{ play(m.midi, i*d, 0.5); playTimers.push(setTimeout(()=>{ ex.hlMidi=m.midi; renderEx({s:m.s,f:m.f}); }, i*d*1000)); });
  playTimers.push(setTimeout(()=>{ ex.hlMidi=null; renderEx(); }, path.length*d*1000+300));
}

/* ---------- wiring for Today / Practice ---------- */
function prRender(){
  document.querySelectorAll(".prtab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.p===prPanel)));
  ["metro","prog","songs"].forEach(k=>{ document.getElementById("pr-"+k).hidden = k!==prPanel; });
  if(prPanel==="metro") renderMetro(); if(prPanel==="prog") renderProg(); if(prPanel==="songs") renderSongs();
}
document.querySelectorAll(".prtab").forEach(b=>b.onclick=()=>prShow(b.dataset.p));
const syncTempo=()=>{ const t=document.getElementById("tempo"); if(t){ t.value=ex.tempo; document.getElementById("tempoVal").textContent=ex.tempo; } store.set("tempo",ex.tempo); if(document.getElementById("mtBpm")){ document.getElementById("mtBpm").textContent=ex.tempo; document.getElementById("mtTempo").value=ex.tempo; } };
document.getElementById("mtTempo").oninput=e=>{ ex.tempo=+e.target.value; syncTempo(); };
document.getElementById("mtMinus").onclick=()=>{ ex.tempo=Math.max(30,ex.tempo-5); syncTempo(); };
document.getElementById("mtPlus").onclick=()=>{ ex.tempo=Math.min(240,ex.tempo+5); syncTempo(); };
document.getElementById("mtTap").onclick=()=>{ const now=performance.now(); mt.taps=mt.taps.filter(t=>now-t<2500); mt.taps.push(now); ctx(); click(0,false); if(mt.taps.length>=2){ const iv=[]; for(let i=1;i<mt.taps.length;i++) iv.push(mt.taps[i]-mt.taps[i-1]); const avg=iv.slice(-4).reduce((a,b)=>a+b,0)/Math.min(4,iv.length); ex.tempo=Math.max(30,Math.min(240,Math.round(60000/avg))); syncTempo(); } };
document.getElementById("mtStart").onclick=()=>{ if(mt.on){ mtStop(); } else mtStart(); };
document.getElementById("mtGap").onchange=e=>{ mt.gapOn=e.target.checked; };
document.getElementById("mtTr").onchange=e=>{ mt.trOn=e.target.checked; };
[["mtGapPlay","gapPlay"],["mtGapMute","gapMute"],["mtTrInc","trInc"],["mtTrEvery","trEvery"],["mtTrMax","trMax"]].forEach(([id,k])=>{ document.getElementById(id).onchange=e=>{ const v=Math.max(1,+e.target.value||1); mt[k]=v; }; });
document.getElementById("pbPlay").onclick=()=>{ if(pb.on) pbStop(); else pbStart(); };
document.getElementById("pbClear").onclick=()=>{ pbStop(); pb.seq=[]; store.set("pbSeq",[]); renderProg(); };
document.getElementById("pbSave").onclick=()=>{ if(!pb.seq.length) return; const sv=store.get("pbSaved",[]); const name=`${KEYNAMES[pb.key].split("/")[0]} ${pb.mode}: ${pb.seq.map(c=>romanFor(c.r,c.t,pb.key)).join("–")}`; sv.unshift({name, key:pb.key, mode:pb.mode, seq:pb.seq.slice()}); store.set("pbSaved",sv.slice(0,20)); renderProg(); };
document.getElementById("soPlay").onclick=()=>{ if(so.on){ soStop(); renderSongs(); } else soStart(); };
document.getElementById("soLoop").onchange=e=>{ so.loop=e.target.checked; };
document.getElementById("arpPlay").onclick=playArp;
document.getElementById("arp7").onchange=e=>{ ex.arp.seventh=e.target.checked; renderEx(); };
document.getElementById("tdReset").onclick=()=>{ const m=document.getElementById("tdResetMsg"); if(m.dataset.confirm!=="1"){ m.dataset.confirm="1"; m.textContent="Press again to confirm: this clears drill results and the heat map (not your streak or planner)."; return; } store.set("stats",{}); store.set("heat",{}); m.dataset.confirm=""; m.textContent="Drill statistics cleared."; renderDashboard(); };
const pill=document.getElementById("tdPill");
pill.querySelector(".pt").onclick=()=>show("today");
pill.querySelector(".pp").onclick=()=>{ TL.run=!TL.run; tickPill(); };
pill.querySelector(".px").onclick=()=>{ clearInterval(TL.timer); TL.step=null; TL.run=false; tickPill(); renderToday(); };


/* =================== STANDALONE METRONOME =================== */
const MTAAL = {
  keherwa:{name:"Keherwa", bols:["Dha","Ge","Na","Ti","Na","Ka","Dhi","Na"], marks:{0:"X",4:"0"}, div:[4,4]},
  dadra:{name:"Dadra", bols:["Dha","Dhi","Na","Dha","Ti","Na"], marks:{0:"X",3:"0"}, div:[3,3]},
  rupak:{name:"Rupak", bols:["Ti","Ti","Na","Dhi","Na","Dhi","Na"], marks:{0:"0",3:"1",5:"2"}, div:[3,2,2]},
  jhaptaal:{name:"Jhaptaal", bols:["Dhi","Na","Dhi","Dhi","Na","Ti","Na","Dhi","Dhi","Na"], marks:{0:"X",2:"2",5:"0",7:"3"}, div:[2,3,2,3]},
  ektaal:{name:"Ektaal", bols:["Dhin","Dhin","DhaGe","TiRaKiTa","Tu","Na","Kat","Ta","DhaGe","TiRaKiTa","Dhi","Na"], marks:{0:"X",2:"0",4:"2",6:"0",8:"3",10:"4"}, div:[2,2,2,2,2,2]},
  teentaal:{name:"Teentaal", bols:["Dha","Dhin","Dhin","Dha","Dha","Dhin","Dhin","Dha","Dha","Tin","Tin","Ta","Ta","Dhin","Dhin","Dha"], marks:{0:"X",4:"2",8:"0",12:"3"}, div:[4,4,4,4]},
};
const SUBS = { 1:[0], 2:[0,1/2], 3:[0,1/3,2/3], 4:[0,1/4,1/2,3/4], 5:[0,.2,.4,.6,.8], 6:[0,1/6,2/6,3/6,4/6,5/6], swing:[0,2/3], dotted:[0,3/4] };
const MET_DEF = { bpm:90, num:4, den:4, group:"", compound:false, taal:"", sub:"1", subVol:0.5, sound:"click", vol:0.8, flash:false, wake:true,
  gapOn:false, gapPlay:2, gapMute:2, randOn:false, randPct:20, trOn:false, trInc:4, trEvery:4, trMax:160, trLoop:false,
  stopMinOn:false, stopMin:10, stopBarsOn:false, stopBars:32, acc:{} };
const met = { s: Object.assign({}, MET_DEF, store.get("met",{})), on:false, timer:null, next:0, i:0, bar:0, q:[], nodes:[], out:null, noise:null,
  t0:0, startBpm:0, stopAt:null, raf:null, wl:null, curBar:null, dirty:true, taps:[] };
const metSave = ()=>store.set("met", met.s);
const LEVELS=[3,2,1,0.5,0];
function tempoName(b){ return b<40?"Grave": b<60?"Largo": b<66?"Larghetto": b<76?"Adagio": b<108?"Andante": b<120?"Moderato": b<156?"Allegro": b<176?"Vivace": b<200?"Presto":"Prestissimo"; }
function metAccKey(){ const s=met.s; return s.taal? "taal:"+s.taal : `${s.num}/${s.den}/${s.group}/${s.compound?1:0}`; }
function metGroups(){
  const s=met.s;
  if(s.taal) return MTAAL[s.taal].div.slice();
  if(s.den===8 && s.compound && s.num%3===0 && s.num>=6) return Array(s.num/3).fill(3);
  const g=(s.group||"").split("+").map(x=>parseInt(x,10)).filter(x=>x>0);
  if(g.length && g.reduce((a,b)=>a+b,0)===s.num) return g;
  return null;
}
function metBar(){
  if(!met.dirty && met.curBar) return met.curBar;
  const s=met.s, out=[]; const groups=metGroups(); const starts=new Set(); if(groups){ let k=0; groups.forEach(g=>{ starts.add(k); k+=g; }); }
  if(s.taal){ const T=MTAAL[s.taal];
    T.bols.forEach((b,i)=>{ const mk=T.marks[i]; const def= i===0?3 : (mk && mk!=="0")?2 : 1; out.push({bol:b, mark:mk||"", group:starts.has(i), def}); }); }
  else { for(let i=0;i<s.num;i++){ const def= i===0?3 : (groups && starts.has(i))?2 : 1; out.push({bol:"", mark:"", group: groups? starts.has(i) : true, def}); } }
  const ov=(s.acc[metAccKey()]||{}); out.forEach((p,i)=>{ p.acc = ov[i]!==undefined ? ov[i] : p.def; });
  met.curBar={pulses:out, groups}; met.dirty=false; return met.curBar;
}
function metPulseDur(){ const s=met.s; if(!s.taal && s.den===8 && s.compound && s.num%3===0 && s.num>=6) return 60/s.bpm/3; return 60/s.bpm; }
function metUnit(){ const s=met.s; if(s.taal) return "♩ (matra)"; if(s.den===8 && s.compound && s.num%3===0 && s.num>=6) return "♩. (dotted quarter)"; return {2:"𝅗𝅥 (half)",4:"♩ (quarter)",8:"♪ (eighth)",16:"𝅘𝅥𝅯 (sixteenth)"}[s.den]; }

/* ---- sound ---- */
function metOut(){ const c=ctx(); if(!c) return null; if(!met.out){ met.out=c.createGain(); met.out.connect(c.destination); } met.out.gain.value=met.s.vol; return met.out; }
function metNoise(){ const c=ctx(); if(!met.noise){ const b=c.createBuffer(1, Math.floor(c.sampleRate*0.25), c.sampleRate); const d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; met.noise=b; } return met.noise; }
function metTone(t, type, f0, f1, dur, vol){ const c=ctx(), o=c.createOscillator(), g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f0,t); if(f1!==f0) o.frequency.exponentialRampToValueAtTime(f1,t+Math.min(dur,0.05));
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002,vol),t+0.002); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g); g.connect(metOut()); o.start(t); o.stop(t+dur+0.02); met.nodes.push(o); }
function metNoiseHit(t, hp, dur, vol){ const c=ctx(), src=c.createBufferSource(), f=c.createBiquadFilter(), g=c.createGain(); src.buffer=metNoise(); f.type="highpass"; f.frequency.value=hp;
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002,vol),t+0.002); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  src.connect(f); f.connect(g); g.connect(metOut()); src.start(t); src.stop(t+dur+0.02); met.nodes.push(src); }
function metHit(t, level, sub, bol){
  const s=met.s; const v = sub ? 0.35*s.subVol : ({3:1, 2:0.8, 1:0.55, 0.5:0.28}[level]||0.5);
  if(v<=0.001) return;
  const snd = s.taal && s.sound==="click" ? "tabla" : s.sound;
  const hi = level===3, mid = level===2;
  switch(snd){
    case "wood": metTone(t,"sine", hi?1500:mid?1250:sub?900:1050, hi?1200:mid?1000:sub?750:850, 0.07, v); break;
    case "beep": metTone(t,"sine", hi?1760:mid?1320:sub?660:880, hi?1760:mid?1320:sub?660:880, sub?0.05:0.09, v*0.8); break;
    case "hat": metNoiseHit(t, hi?5000:7000, hi?0.12:sub?0.03:0.05, v*0.9); break;
    case "clave": metTone(t,"sine", hi?2800:mid?2500:sub?1800:2200, hi?2800:mid?2500:sub?1800:2200, 0.05, v); break;
    case "tabla": {
      const b=(bol||""); const bass=/dh|ge/i.test(b) && !sub;
      if(bass) metTone(t,"sine", 120, 75, 0.38, v*0.9);
      metTone(t,"sine", sub?820: /tin|ti|na|ta|tu|ka/i.test(b)? 700 : 560, sub?800:540, sub?0.06:0.16, (sub? v : v*0.7));
      if(hi) metNoiseHit(t, 3000, 0.03, v*0.25);
      break; }
    default: metTone(t,"triangle", hi?2200:mid?1700:sub?1000:1300, hi?2200:mid?1700:sub?1000:1300, sub?0.025:0.04, v);
  }
}

/* ---- scheduler ---- */
function metSched(){
  if(!met.on) return; const c=ctx(); if(!c) return;
  const s=met.s; const look = document.hidden ? 1.6 : 0.15;
  if(met.stopAt!==null && c.currentTime>=met.stopAt){ metStop("Finished: bar limit reached."); return; }
  if(s.stopMinOn && c.currentTime-met.t0 >= s.stopMin*60){ metStop(`Finished: ${s.stopMin} minute${s.stopMin==1?"":"s"} done.`); return; }
  while(met.next < c.currentTime+look && met.stopAt===null){
    const bar=metBar(), p=bar.pulses[met.i], dur=metPulseDur(), offs=SUBS[s.sub]||[0];
    const gapMuted = s.gapOn && (met.bar % (s.gapPlay+s.gapMute)) >= s.gapPlay;
    const randMuted = s.randOn && met.i>0 && Math.random()*100 < s.randPct;
    if(!gapMuted){
      offs.forEach((o,k)=>{ const t=met.next+o*dur; if(k===0){ if(!randMuted && p.acc>0) metHit(t, p.acc, false, p.bol); } else metHit(t, 1, true, p.bol); });
    }
    met.q.push({t:met.next, i:met.i, bar:met.bar, gap:gapMuted, rand:randMuted});
    if(met.q.length>400) met.q.splice(0, met.q.length-400);
    met.next+=dur; met.i++;
    if(met.i>=bar.pulses.length){
      met.i=0; met.bar++;
      if(s.trOn && met.bar % s.trEvery===0){ let nb=s.bpm+s.trInc; if(nb>s.trMax) nb = s.trLoop ? met.startBpm : s.trMax; if(nb!==s.bpm){ s.bpm=nb; metSave(); met.uiTempo=true; } }
      if(s.stopBarsOn && met.bar>=s.stopBars) met.stopAt=met.next;
    }
  }
  met.nodes = met.nodes.filter(n=>{ try{ return n._t===undefined || n._t>c.currentTime; }catch(e){ return false; } }).slice(-600);
}
function metFrame(){
  if(!met.on){ met.raf=null; return; }
  const c=ctx(); let ev=null; while(met.q.length && met.q[0].t<=c.currentTime){ ev=met.q.shift(); }
  if(ev){ document.querySelectorAll("#mxLights .mxl").forEach((el,k)=>el.classList.toggle("now", k===ev.i));
    const pulse=document.getElementById("mxPulse"); pulse.className="mxpulse lv"+String(metBar().pulses[ev.i].acc).replace(".","")+(ev.gap||ev.rand?" silent":""); void pulse.offsetWidth; pulse.classList.add("hit");
    if(ev.i===0 && met.s.flash && !ev.gap){ const f=document.getElementById("mxFlash"); f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }
    document.getElementById("mxBar").textContent = ev.bar+1;
    const msg = ev.gap ? "Silent bar: keep counting!" : "";
    document.getElementById("mxState").textContent = msg;
    const pill=document.getElementById("mxPill"); if(pill && !pill.hidden){ pill.querySelector(".mxpb").textContent = ev.i+1; pill.classList.toggle("tick", ev.i===0); }
  }
  const el=Math.max(0, c.currentTime-met.t0); document.getElementById("mxTime").textContent = `${Math.floor(el/60)}:${String(Math.floor(el%60)).padStart(2,"0")}`;
  if(met.uiTempo){ met.uiTempo=false; metTempoUI(); }
  met.raf=requestAnimationFrame(metFrame);
}
async function metWake(on){
  try{ if(on && met.s.wake && "wakeLock" in navigator && !met.wl && document.visibilityState==="visible"){ met.wl=await navigator.wakeLock.request("screen"); met.wl.addEventListener("release",()=>{ met.wl=null; }); }
       else if(!on && met.wl){ await met.wl.release(); met.wl=null; } }catch(e){ met.wl=null; }
}
function metStart(){
  const c=ctx(); if(!c) return;
  if(typeof mt!=="undefined" && mt.on) mtStop();
  metOut(); met.on=true; met.i=0; met.bar=0; met.q=[]; met.stopAt=null; met.next=c.currentTime+0.12; met.t0=met.next; met.startBpm=met.s.bpm; met.dirty=true;
  clearInterval(met.timer); met.timer=setInterval(metSched, 25); metSched();
  if(!met.raf) met.raf=requestAnimationFrame(metFrame);
  metWake(true); markPracticed(); metRunUI();
}
function metStop(msg){
  met.on=false; clearInterval(met.timer); met.timer=null;
  const c=ctx(); met.nodes.forEach(n=>{ try{ n.stop(); }catch(e){} }); met.nodes=[]; met.q=[];
  document.querySelectorAll("#mxLights .mxl").forEach(el=>el.classList.remove("now"));
  document.getElementById("mxState").textContent = msg||"";
  metWake(false); metRunUI();
}
function metRunUI(){
  const b=document.getElementById("mxStart"); b.textContent = met.on? "■ Stop" : "▶ Start"; b.classList.toggle("running", met.on);
  const pill=document.getElementById("mxPill"); pill.hidden = !met.on || !document.getElementById("view-metro").hidden;
  if(!met.on){ const p=document.getElementById("mxPulse"); if(p) p.className="mxpulse"; }
  metPillText();
}
function metPillText(){ const pill=document.getElementById("mxPill"); if(!pill) return; const s=met.s; pill.querySelector(".mxpt").textContent = `♩ ${s.bpm} · ${s.taal? MTAAL[s.taal].name : s.num+"/"+s.den}`; }
function metTempoUI(){
  const s=met.s; document.getElementById("mxBpm").textContent=s.bpm; document.getElementById("mxTempo").value=s.bpm;
  document.getElementById("mxName").textContent = `${tempoName(s.bpm)} · ${metUnit()} = ${s.bpm}`;
  document.querySelectorAll("#mxMarks .chip").forEach(b=>b.setAttribute("aria-pressed", String(+b.dataset.bpm===s.bpm)));
  metPillText();
}
function metSetBpm(b){ met.s.bpm=Math.max(20,Math.min(300,Math.round(b))); metSave(); metTempoUI(); }

/* ---- UI ---- */
function renderLightsMx(){
  const box=document.getElementById("mxLights"); box.innerHTML=""; const bar=metBar(), s=met.s;
  let grp=null;
  if(!bar.groups){ grp=document.createElement("div"); grp.className="mxgrp"; grp.style.flexWrap="wrap"; box.appendChild(grp); }
  bar.pulses.forEach((p,i)=>{
    if(!grp || (bar.groups && p.group && i>0)){ grp=document.createElement("div"); grp.className="mxgrp"; box.appendChild(grp); }
    const b=document.createElement("button"); b.type="button"; b.className="mxl lv"+String(p.acc).replace(".","");
    const lab = {3:"strong",2:"accent",1:"normal",0.5:"soft",0:"muted"}[p.acc];
    b.setAttribute("aria-label", `Beat ${i+1}, ${lab}${s.taal?"":". Tap to change"}`);
    b.innerHTML=`<span class="n">${i+1}</span>${p.mark?`<span class="mk">${p.mark}</span>`:""}${p.bol?`<span class="bol">${p.bol}</span>`:`<span class="lvl">${{3:"●●",2:"●",1:"○",0.5:"·",0:"×"}[p.acc]}</span>`}`;
    b.onclick=()=>{ const key=metAccKey(); const ov=s.acc[key]||(s.acc[key]={}); const cur=p.acc; ov[i]=LEVELS[(LEVELS.indexOf(cur)+1)%LEVELS.length]; met.dirty=true; metSave(); renderLightsMx(); };
    grp.appendChild(b);
  });
}
function renderMet(){
  const s=met.s; metTempoUI();
  chipGroup("mxSigChips", [["2/4","2/4"],["3/4","3/4"],["4/4","4/4"],["5/4","5/4"],["6/8","6/8"],["7/8","7/8"],["9/8","9/8"],["12/8","12/8"]], s.taal? "" : `${s.num}/${s.den}`, v=>{ const [n,d]=v.split("/").map(Number); s.num=n; s.den=d; s.taal=""; s.group= v==="7/8"?"2+2+3": v==="5/4"?"3+2":""; s.compound= d===8 && n%3===0; met.dirty=true; metSave(); renderMet(); });
  document.getElementById("mxNum").value=s.num; chipGroup("mxDenChips", [[2,"2"],[4,"4"],[8,"8"],[16,"16"]], s.den, v=>{ s.den=v; s.taal=""; met.dirty=true; metSave(); renderMet(); });
  document.getElementById("mxGroup").value=s.group; const gOK=metGroups(); document.getElementById("mxGroupNote").textContent = s.group && !gOK && !(s.den===8&&s.compound) ? `Groups must add up to ${s.num}.` : "";
  const canC = s.den===8 && s.num%3===0 && s.num>=6; document.getElementById("mxCompWrap").hidden=!canC; document.getElementById("mxComp").checked=s.compound;
  chipGroup("mxTaalChips", [["","None"],...Object.entries(MTAAL).map(([k,t])=>[k, `${t.name} ${t.bols.length}`])], s.taal, v=>{ s.taal=v; met.dirty=true; metSave(); renderMet(); });
  chipGroup("mxSubChips", [["1","None"],["2","♪♪ 2"],["3","Triplet 3"],["4","16ths 4"],["5","5"],["6","6"],["swing","Swing"],["dotted","Dotted ♪.♬"]], s.sub, v=>{ s.sub=v; metSave(); renderMet(); });
  document.getElementById("mxSubVol").value=s.subVol;
  chipGroup("mxSoundChips", [["click","Click"],["wood","Woodblock"],["beep","Beep"],["hat","Hi-hat"],["clave","Clave"],["tabla","Tabla tones"]], s.sound, v=>{ s.sound=v; metSave(); renderMet(); if(!met.on){ ctx(); metOut(); const t=ctx().currentTime+0.03; metHit(t,3,false,"Dha"); metHit(t+0.3,1,false,"Na"); } });
  document.getElementById("mxVol").value=s.vol;
  ["flash","wake","gapOn","randOn","trOn","trLoop","stopMinOn","stopBarsOn"].forEach(k=>{ const el=document.getElementById("mx_"+k); if(el) el.checked=!!s[k]; });
  ["gapPlay","gapMute","randPct","trInc","trEvery","trMax","stopMin","stopBars"].forEach(k=>{ const el=document.getElementById("mx_"+k); if(el) el.value=s[k]; });
  document.getElementById("mxSigInfo").textContent = s.taal ? `${MTAAL[s.taal].name}: ${MTAAL[s.taal].bols.length} matras in vibhags of ${MTAAL[s.taal].div.join(" + ")}. X = sam, 0 = khali, numbers = tali. The theka's bols are shown on each beat; "Tabla tones" plays bass strokes on Dha/Dhi/Ge.` :
    `${s.num}/${s.den}: each click is one ${metUnit()}${metGroups()? `, grouped ${metGroups().join(" + ")}` : ""}. Tap a beat to cycle strong → accent → normal → soft → muted.`;
  renderLightsMx(); renderPresetsMx(); metRunUI();
}
function renderPresetsMx(){
  const marks=[["Largo",50],["Adagio",70],["Andante",92],["Moderato",112],["Allegro",132],["Presto",176]];
  const mb=document.getElementById("mxMarks"); mb.innerHTML=""; marks.forEach(([n,b])=>{ const c=document.createElement("button"); c.type="button"; c.className="chip"; c.dataset.bpm=b; c.textContent=`${n} ${b}`; c.setAttribute("aria-pressed",String(met.s.bpm===b)); c.onclick=()=>metSetBpm(b); mb.appendChild(c); });
  const list=store.get("metPresets",[]), box=document.getElementById("mxPresets"); box.innerHTML="";
  if(!list.length) box.innerHTML=`<span class="hint">Save your current settings (tempo, metre or taal, sound, trainers) to recall them later, for example one per song.</span>`;
  list.forEach((p,i)=>{ const row=document.createElement("div"); row.className="pbsaved"; const b=document.createElement("button"); b.type="button"; b.className="chip"; b.textContent=`${p.name} · ${p.s.bpm} bpm · ${p.s.taal? MTAAL[p.s.taal].name : p.s.num+"/"+p.s.den}`;
    b.onclick=()=>{ const was=met.on; met.s=Object.assign({}, MET_DEF, JSON.parse(JSON.stringify(p.s))); met.dirty=true; metSave(); renderMet(); if(was){ met.startBpm=met.s.bpm; } };
    const d=document.createElement("button"); d.type="button"; d.className="chip"; d.textContent="Delete"; d.onclick=()=>{ const l=store.get("metPresets",[]); l.splice(i,1); store.set("metPresets",l); renderPresetsMx(); };
    row.append(b,d); box.appendChild(row); });
}
function metBind(){
  const s=()=>met.s;
  document.getElementById("mxStart").onclick=()=>{ if(met.on) metStop(); else metStart(); };
  document.getElementById("mxTempo").oninput=e=>metSetBpm(+e.target.value);
  [["mxM5",-5],["mxM1",-1],["mxP1",1],["mxP5",5]].forEach(([id,d])=>document.getElementById(id).onclick=()=>metSetBpm(s().bpm+d));
  document.getElementById("mxTap").onclick=()=>{ const now=performance.now(); met.taps=met.taps.filter(t=>now-t<3000); met.taps.push(now); ctx(); metOut(); metHit(ctx().currentTime+0.01,1,false,"Na");
    if(met.taps.length>=2){ const iv=[]; for(let i=1;i<met.taps.length;i++) iv.push(met.taps[i]-met.taps[i-1]); const r=iv.slice(-6); metSetBpm(60000/(r.reduce((a,b)=>a+b,0)/r.length)); }
    document.getElementById("mxTapNote").textContent = met.taps.length<2? "Keep tapping…" : `${met.taps.length} taps`; };
  document.getElementById("mxNum").onchange=e=>{ const v=Math.max(1,Math.min(15,parseInt(e.target.value,10)||4)); s().num=v; s().taal=""; met.dirty=true; metSave(); renderMet(); };
  document.getElementById("mxGroup").onchange=e=>{ s().group=e.target.value.replace(/[^0-9+]/g,""); met.dirty=true; metSave(); renderMet(); };
  document.getElementById("mxComp").onchange=e=>{ s().compound=e.target.checked; met.dirty=true; metSave(); renderMet(); };
  document.getElementById("mxSubVol").oninput=e=>{ s().subVol=+e.target.value; metSave(); };
  document.getElementById("mxVol").oninput=e=>{ s().vol=+e.target.value; metSave(); if(met.out) met.out.gain.value=s().vol; };
  ["flash","wake","gapOn","randOn","trOn","trLoop","stopMinOn","stopBarsOn"].forEach(k=>{ const el=document.getElementById("mx_"+k); el.onchange=()=>{ s()[k]=el.checked; metSave(); if(k==="wake") metWake(met.on && el.checked); if(k==="stopBarsOn" && !el.checked) met.stopAt=null; }; });
  ["gapPlay","gapMute","randPct","trInc","trEvery","trMax","stopMin","stopBars"].forEach(k=>{ const el=document.getElementById("mx_"+k); el.onchange=()=>{ const v=Math.max(+el.min||0, Math.min(+el.max||9999, Math.round(+el.value||0))); el.value=v; s()[k]=v; metSave(); }; });
  document.getElementById("mxSave").onclick=()=>{ const nm=document.getElementById("mxName2").value.trim() || `${s().taal? MTAAL[s().taal].name : s().num+"/"+s().den} at ${s().bpm}`; const l=store.get("metPresets",[]); l.unshift({name:nm, s:JSON.parse(JSON.stringify(s()))}); store.set("metPresets", l.slice(0,30)); document.getElementById("mxName2").value=""; renderPresetsMx(); };
  document.getElementById("mxReset").onclick=()=>{ const key=metAccKey(); delete s().acc[key]; met.dirty=true; metSave(); renderLightsMx(); };
  const pill=document.getElementById("mxPill");
  pill.querySelector(".mxpt").onclick=()=>show("metro");
  pill.querySelector(".mxps").onclick=()=>metStop();
  document.addEventListener("keydown",e=>{
    if(document.getElementById("view-metro").hidden) return; if(e.target.closest && e.target.closest("input,select,textarea")) return;
    if(e.code==="Space"){ e.preventDefault(); if(met.on) metStop(); else metStart(); }
    else if(e.key==="ArrowUp"||e.key==="ArrowRight"){ e.preventDefault(); metSetBpm(s().bpm+(e.shiftKey?5:1)); }
    else if(e.key==="ArrowDown"||e.key==="ArrowLeft"){ e.preventDefault(); metSetBpm(s().bpm-(e.shiftKey?5:1)); }
    else if(e.key==="t"||e.key==="T"){ document.getElementById("mxTap").click(); }
  });
  document.addEventListener("visibilitychange",()=>{ if(!met.on) return; if(document.visibilityState==="visible"){ met.q=[]; metWake(true); metSched(); } });
}

metBind();

/* =================== NOTATION BUILDER =================== */
const NB_TIMES=["4/4","3/4","2/4","C","cut","6/8","9/8","12/8","3/8","5/4","7/8","2/2","6/4","7/4","5/8"];
const NB_GROUP={"5/4":"3+2","7/8":"2+2+3"};
const NB_DUR=[["w","Whole",4],["h","Half",2],["q","Quarter",1],["e","Eighth",0.5],["s","16th",0.25]];
const nb = { song:null, sel:null, mode:"view", cur:{d:"q",dots:0,rest:false,acc:"",trip:false}, tripOpen:null, undo:[], redo:[], zoom: store.get("nbZoom",1),
  per: store.get("nbPer","auto"), tab: store.get("nbTab",true), sar: store.get("nbSar",false), counts:false, play:{on:false,timers:[],loop:false}, sys:[], dirtyTimer:null, sound: store.get("nbSound","guitar"), uidN:1 };
const nbUid=()=>"n"+(Date.now().toString(36))+(nb.uidN++);
function nbBarQ(song){ const ti=timeInfo(song.time); return ti.num*4/ti.den; }
function nbBeats(n){ return SDUR[n.d]*(n.dots===1?1.5:n.dots===2?1.75:1)*(n.trip?2/3:1); }
function nbCap(song,b){ return (b===0 && song.pickup)? song.pickup : nbBarQ(song); }
function nbFill(song,b){ return song.bars[b].ev.reduce((a,n)=>a+nbBeats(n),0); }
function nbNewSong(title){ return {id:"s"+Date.now().toString(36), title:title||"Untitled song", key:0, time:"4/4", tempo:80, pickup:0, bars:[{ev:[],end:"|",start:"",volta:""}], updated:Date.now()}; }
function nbDemo(){
  const e=ETUDES.find(x=>x.id==="bhupali"); const song=nbNewSong("Demo: Morning Bhupali"); song.key=7; song.tempo=76; song.bars=[];
  const sarOf=(m)=>SAR[mod(m-7,12)];
  e.bars.forEach(([ch,str],bi)=>{ const ev=str.split(" ").map((tok,k)=>{ const n=parseNote(tok); const midi=NATPC[n.letter]+n.acc+12*(n.oct+1);
    return {uid:nbUid(), d:"q", dots:0, r:false, letter:n.letter, oct:n.oct, acc:"", chord: k===0? chName(ch[0],ch[1]) : "", lyric: sarOf(midi)}; });
    song.bars.push({ev, end: bi===e.bars.length-1? "|." : "|", start:"", volta:""}); });
  // a little variety: a tie and dynamics
  song.bars[0].ev[0].dyn="mp"; song.bars[7].ev[2].d="h"; song.bars[7].ev.splice(3,1); song.bars[7].ev[2].ferm=true;
  return song;
}
function nbSongs(){ let l=store.get("nbSongs",null); if(!l || !l.length){ l=[nbDemo()]; store.set("nbSongs",l); } return l; }
function nbSaveSong(){ const l=nbSongs(); nb.song.updated=Date.now(); const i=l.findIndex(x=>x.id===nb.song.id); if(i>=0) l[i]=nb.song; else l.unshift(nb.song); store.set("nbSongs",l); store.set("nbCur",nb.song.id); }
function nbLoad(id){ const l=nbSongs(); nb.song=JSON.parse(JSON.stringify(l.find(x=>x.id===id)||l[0])); nb.sel=null; nb.undo=[]; nb.redo=[]; nb.tripOpen=null; store.set("nbCur",nb.song.id); }
function nbSnap(){ nb.undo.push(JSON.stringify({song:nb.song, sel:nb.sel})); if(nb.undo.length>120) nb.undo.shift(); nb.redo=[]; }
function nbCommit(){ nbSaveSong(); nbRender(); }
function nbUndo(){ if(!nb.undo.length) return; nb.redo.push(JSON.stringify({song:nb.song, sel:nb.sel})); const st=JSON.parse(nb.undo.pop()); nb.song=st.song; nb.sel=st.sel; nbCommit(); }
function nbRedo(){ if(!nb.redo.length) return; nb.undo.push(JSON.stringify({song:nb.song, sel:nb.sel})); const st=JSON.parse(nb.redo.pop()); nb.song=st.song; nb.sel=st.sel; nbCommit(); }
function nbSelNote(){ if(!nb.sel || nb.sel.i<0) return null; const b=nb.song.bars[nb.sel.b]; return b && b.ev[nb.sel.i] || null; }
function nbWritten(n){ const info=scaleInfo(nb.song.key,"major"); const acc= n.acc==="#"?1: n.acc==="b"?-1: n.acc==="n"?0 : (info.keysig[n.letter]||0); return NATPC[n.letter]+acc+12*(n.oct+1); }

/* ---- spelling a sounding/written midi in the song's key ---- */
function nbSpell(writtenMidi){
  const info=scaleInfo(nb.song.key,"major"); const pc=mod(writtenMidi,12);
  let cand=info.notes.find(x=>x.pc===pc);
  let letter, acc;
  if(cand){ letter=cand.letter; acc= ""; }
  else { const name=(info.flats?FLAT:SHARP)[pc]; letter=LETTERS.indexOf(name[0]); const a= name.length>1? (name[1]==="♯"?1:-1) : 0; const ks=info.keysig[letter]||0; acc= a===ks? "" : a===1? "#" : a===-1? "b" : "n"; }
  const natural=NATPC[letter]; let oct=Math.floor((writtenMidi - (mod(pc-natural+6,12)-6))/12)-1;
  return {letter, oct, acc};
}

/* ---- editing operations ---- */
function nbInsert(note){
  nbSnap();
  const song=nb.song; let b= nb.sel? nb.sel.b : song.bars.length-1, i= nb.sel? nb.sel.i+1 : song.bars[b].ev.length;
  // if the current bar is already full and we are adding at its end, move on to the next bar (creating it)
  if(i>=song.bars[b].ev.length && nbFill(song,b) >= nbCap(song,b)-1e-9){ b++; i=0; if(b>=song.bars.length) song.bars.push({ev:[],end: song.bars[b-1].end==="|."? "|." : "|", start:"", volta:""}); if(song.bars[b-1].end==="|.") song.bars[b-1].end="|"; }
  const n=Object.assign({uid:nbUid(), d:nb.cur.d, dots:nb.cur.dots, r:nb.cur.rest, acc:nb.cur.rest?"":nb.cur.acc}, note); nb.cur.acc="";
  if(nb.cur.trip){ if(!nb.tripOpen || nb.tripOpen.count>=3 || nb.tripOpen.bar!==b){ nb.tripOpen={id:"t"+nbUid(), count:0, bar:b}; } n.trip=nb.tripOpen.id; nb.tripOpen.count++; }
  song.bars[b].ev.splice(i,0,n); nb.sel={b,i};
  if(!n.r){ ctx(); play(nbWritten(n) - (nb.sound==="guitar"?12:0), 0, 0.5); }
  nbCommit();
}
function nbAddPitch(letter, oct){ nbInsert({letter, oct}); }
function nbAddRest(){ nbInsert({r:true, letter:6, oct:4}); }
function nbDelete(){ const n=nbSelNote(); if(!n) return; nbSnap(); const bar=nb.song.bars[nb.sel.b]; bar.ev.splice(nb.sel.i,1); nb.sel.i=Math.min(nb.sel.i, bar.ev.length-1);
  if(nb.sel.i<0){ if(nb.sel.b>0 && !bar.ev.length && nb.song.bars.length>1){ nb.sel={b:nb.sel.b, i:-1}; } } nbCommit(); }
function nbMove(d){ const n=nbSelNote(); if(!n || n.r) return; nbSnap(); let dd=dia(n.letter,n.oct)+d; dd=Math.max(dia(0,2), Math.min(dia(2,7), dd)); n.letter=mod(dd,7); n.oct=Math.floor(dd/7); n.acc=""; ctx(); play(nbWritten(n)-(nb.sound==="guitar"?12:0),0,0.5); nbCommit(); }
function nbSetProp(k,v){ const n=nbSelNote(); if(!n) return; nbSnap(); if(v===undefined) n[k]=!n[k]; else n[k]=v; nbCommit(); }
function nbStep(d){ const s=nb.song; if(!nb.sel){ nb.sel={b:0,i:-1}; }
  let {b,i}=nb.sel; i+=d;
  while(b>=0 && b<s.bars.length && (i<0 || i>=s.bars[b].ev.length)){ if(i<0){ b--; if(b>=0) i=s.bars[b].ev.length-1; } else { b++; i=0; } if(b>=0 && b<s.bars.length && !s.bars[b].ev.length){ nb.sel={b,i:-1}; nbRender(); return; } }
  if(b<0||b>=s.bars.length) return; nb.sel={b,i}; const n=nbSelNote(); if(n && !n.r){ ctx(); play(nbWritten(n)-(nb.sound==="guitar"?12:0),0,0.45); } nbRender(); }
/* bar operations */
function nbBarOp(op){
  const s=nb.song; const b= nb.sel? nb.sel.b : s.bars.length-1; nbSnap();
  if(op==="add"){ s.bars.splice(b+1,0,{ev:[],end:"|",start:"",volta:""}); if(s.bars[b].end==="|."){ s.bars[b].end="|"; s.bars[b+1].end="|."; } nb.sel={b:b+1,i:-1}; }
  else if(op==="insert"){ s.bars.splice(b,0,{ev:[],end:"|",start:"",volta:""}); nb.sel={b,i:-1}; }
  else if(op==="delete"){ if(s.bars.length>1){ const wasFinal=s.bars[b].end==="|."; s.bars.splice(b,1); const nbB=Math.min(b,s.bars.length-1); if(wasFinal) s.bars[s.bars.length-1].end="|."; nb.sel={b:nbB,i:s.bars[nbB].ev.length-1}; } else { s.bars[0].ev=[]; nb.sel={b:0,i:-1}; } }
  else if(op==="clear"){ s.bars[b].ev=[]; nb.sel={b,i:-1}; }
  else if(op==="fill"){ let left=nbCap(s,b)-nbFill(s,b); const vals=[["w",4],["h",2],["q",1],["e",0.5],["s",0.25]];
    while(left>1e-9){ const v=vals.find(x=>x[1]<=left+1e-9); if(!v) break; s.bars[b].ev.push({uid:nbUid(), d:v[0], dots:0, r:true, letter:6, oct:4, acc:""}); left-=v[1]; } nb.sel={b, i:s.bars[b].ev.length-1}; }
  else if(op==="dup"){ const copy=JSON.parse(JSON.stringify(s.bars[b])); copy.ev.forEach(n=>n.uid=nbUid()); if(copy.end==="|.") copy.end="|"; s.bars.splice(b+1,0,copy); if(s.bars[b].end==="|."){ s.bars[b].end="|"; s.bars[b+1].end="|."; } nb.sel={b:b+1, i:copy.ev.length-1}; }
  nbCommit();
}
function nbBarProp(k,v){ const s=nb.song; const b= nb.sel? nb.sel.b : s.bars.length-1; nbSnap(); s.bars[b][k]= (s.bars[b][k]===v && k!=="end")? "" : v; nbCommit(); }

/* ---- TAB positions: stay near the previous fret ---- */
function nbTab(seq){ let prevF=null; return seq.map(m=>{ let best=null; for(let st=6;st>=1;st--){ const f=m-OPEN[st]; if(f<0||f>17) continue; const cost = prevF===null? f : Math.abs(f-prevF) + (f>12? 2:0) + (f===0 && prevF>4? 1.5:0); if(!best||cost<best.cost) best={s:st,f,cost}; } if(best) prevF= best.f===0? prevF : best.f; return best; }); }

/* ---- render ---- */
function nbEventsForBars(b0,b1,meta){
  const s=nb.song, info=scaleInfo(s.key,"major"), ev=[];
  if(s.bars[b0].start==="|:") ev.push({type:"bar", kind:"|:"});
  for(let b=b0;b<=b1;b++){
    const bar=s.bars[b], cap=nbCap(s,b), fill=nbFill(s,b), warn = fill>cap+1e-9;
    if(!bar.ev.length){ ev.push({type:"sp", w:200, nbBar:b}); }
    bar.ev.forEach((n,i)=>{
      const m=nbWritten(n);
      const e={type:"n", dur:n.d, dots:n.dots||0, beats:nbBeats(n), rest:!!n.r, letter:n.letter, oct:n.oct, accTok:n.acc||"", tie:!!n.tie, stacc:!!n.stacc, accent:!!n.accent, ten:!!n.ten, ferm:!!n.ferm, trill:false,
        trip:n.trip||null, slurStart:!!n.slurS, slurEnd:!!n.slurE, dyn:n.dyn||"", chord:n.chord||"", lyric:n.lyric||"", uid:n.uid, nbBar:b, nbI:i,
        sel: nb.sel && nb.sel.b===b && nb.sel.i===i, warn, sar: SAR[mod(m-s.key,12)] + (m-s.key>=72? "′" : m-s.key<60? "," : ""), tab: meta.tab[n.uid]};
      if(i===0 && bar.volta) e.volta=bar.volta;
      ev.push(e);
    });
    if(bar.ev.length && bar.ev.length<6) ev.push({type:"sp", w:Math.max(16, 190-32*bar.ev.length), nbBar:b}); // room to tap more notes in
    const next=s.bars[b+1]; let kind=bar.end||"|";
    if(b<b1 && next && next.start==="|:") kind = kind===":|"? ":|:" : "|:";
    if(b===s.bars.length-1 && kind==="|") kind="|.";
    ev.push({type:"bar", kind, nbBar:b});
  }
  return ev;
}
function nbPer(){ if(nb.per!=="auto") return +nb.per; const w=(document.getElementById("nbScore")||{}).clientWidth || Math.max(300, window.innerWidth-70); const est=w/nb.zoom; return est<440? 1 : est<640? 2 : est<960? 3 : 4; }
function nbRender(){
  const s=nb.song; if(!s) return;
  // header controls
  const ks=document.getElementById("nbKey"); if(ks.dataset.v!==String(s.key)){ ks.value=String(s.key); ks.dataset.v=String(s.key); }
  document.getElementById("nbTime").value=s.time; document.getElementById("nbTempo").value=s.tempo; document.getElementById("nbTitleIn").value=s.title;
  const pk=document.getElementById("nbPickup"); const bq=nbBarQ(s); pk.innerHTML=""; [0,0.25,0.5,0.75,1,1.5,2,3].filter(v=>v<bq).forEach(v=>{ const o=document.createElement("option"); o.value=v; o.textContent= v===0? "None" : `${v} beat${v===1?"":"s"}`; pk.appendChild(o); }); pk.value=String(s.pickup||0);
  // songs list
  const sl=document.getElementById("nbSongs"); sl.innerHTML=""; nbSongs().forEach(x=>{ const o=document.createElement("option"); o.value=x.id; o.textContent=x.title; sl.appendChild(o); }); sl.value=s.id;
  // tab positions for the whole song in order
  const all=[]; s.bars.forEach(bar=>bar.ev.forEach(n=>{ if(!n.r) all.push(n); }));
  const tabs=nbTab(all.map(n=>nbWritten(n)-12)); const tabMap={}; all.forEach((n,k)=>{ tabMap[n.uid]=tabs[k]; });
  // systems
  const box=document.getElementById("nbScore"); const keepScroll=box.scrollTop; box.innerHTML=""; nb.sys=[];
  const per=nbPer();
  for(let b0=0; b0<s.bars.length; b0+=per){
    const b1=Math.min(s.bars.length-1, b0+per-1);
    const ev=nbEventsForBars(b0,b1,{tab:tabMap});
    const res=scoreSVG({time:s.time, key:s.key, events:ev, group:NB_GROUP[s.time], pickup: b0===0? s.pickup : 0, label:`${s.title}, bars ${b0+1} to ${b1+1}`}, {hideTime: b0>0, barNum: String(b0+1), tab: nb.tab, sargam: nb.sar, counts: nb.counts});
    const wrap=document.createElement("div"); wrap.className="nbsys"; res.svg.style.width=(res.width*nb.zoom)+"px"; res.svg.style.height="auto"; if(nb.zoom<=1) res.svg.style.maxWidth="100%"; wrap.appendChild(res.svg); box.appendChild(wrap);
    const sys={b0,b1,res}; nb.sys.push(sys);
    // a short, still tap only: scrolling or dragging over the staff never edits it
    res.svg.addEventListener("pointerdown", ev=>{ if(ev.button>0) return; nb.tap={x:ev.clientX, y:ev.clientY, t:Date.now(), sys, wy:window.scrollY, bt:box.scrollTop, wl:wrap.scrollLeft}; });
    res.svg.addEventListener("pointerup", ev=>{ const t=nb.tap; nb.tap=null; if(!t || t.sys!==sys) return;
      if(Math.hypot(ev.clientX-t.x, ev.clientY-t.y)>9 || Date.now()-t.t>650 || Math.abs(window.scrollY-t.wy)>3 || Math.abs(box.scrollTop-t.bt)>3 || Math.abs(wrap.scrollLeft-t.wl)>3) return;
      nbClick(ev, sys); });
    res.svg.addEventListener("pointercancel", ()=>{ nb.tap=null; });
  }
  box.scrollTop=keepScroll;
  nbStatus(); nbPalette();
}
function nbStatus(){
  const s=nb.song, b= nb.sel? nb.sel.b : s.bars.length-1, cap=nbCap(s,b), fill=nbFill(s,b);
  const n=nbSelNote();
  const fmt=x=>{ const G={"1/2":"½","1/3":"⅓","2/3":"⅔","1/4":"¼","3/4":"¾","1/8":"⅛","3/8":"⅜","5/8":"⅝","7/8":"⅞","1/6":"⅙","5/6":"⅚"}; const w=Math.floor(x+1e-9), f=x-w; if(Math.abs(f)<1e-6) return String(w); let fr=""; for(const dn of [2,3,4,6,8,12,16,24,32]){ const nm=Math.round(f*dn); if(Math.abs(nm/dn-f)<1e-6){ const g=(a,b)=>b?g(b,a%b):a, k=g(nm,dn); const key=(nm/k)+"/"+(dn/k); fr=G[key]||(" "+key); break; } } if(!fr) fr="+"+f.toFixed(2); return (w? w:"")+fr; };
  const st = fill>cap+1e-9 ? `<b class="bad">over by ${fmt(fill-cap)} beat${fill-cap>1?"s":""}</b>` : Math.abs(fill-cap)<1e-9 ? `<b class="good">full</b>` : `${fmt(cap-fill)} beat${cap-fill===1?"":"s"} left`;
  let txt=`Bar ${b+1} of ${s.bars.length}: ${fmt(fill)} of ${fmt(cap)} beats · ${st}`;
  if(n){ const m=nbWritten(n); const nm=n.r? "rest" : `${LETTERS[n.letter]}${n.acc==="#"?"♯":n.acc==="b"?"♭":n.acc==="n"?"♮":""}${n.oct} (sounds ${(isNat(mod(m,12))?SHARP:(scaleInfo(s.key,"major").flats?FLAT:SHARP))[mod(m,12)]}${Math.floor(m/12)-2}, ${SAR[mod(m-s.key,12)]})`;
    txt+=` · Selected: ${NB_DUR.find(x=>x[0]===n.d)[1].toLowerCase()}${n.dots?" dotted".repeat(1)+(n.dots===2?" (double)":""):""}${n.trip?" triplet":""} ${nm}`; }
  document.getElementById("nbStatus").innerHTML=txt;
  const bad=s.bars.map((bar,i)=>({i, f:nbFill(s,i), c:nbCap(s,i)})).filter(x=>x.f>x.c+1e-9 || (x.f>0 && x.f<x.c-1e-9 && x.i<s.bars.length-1));
  document.getElementById("nbCheck").textContent = bad.length? `Check bars: ${bad.slice(0,8).map(x=>x.i+1).join(", ")}${bad.length>8?"…":""} (${bad.some(x=>x.f>x.c)?"some overfull, red":"incomplete"}).` : "All bars add up.";
}
function nbPalette(){
  const n=nbSelNote(), edit = nb.mode==="edit" && n;
  const src = edit? {d:n.d, dots:n.dots||0, rest:!!n.r, acc:n.acc||"", trip:!!n.trip} : nb.cur;
  document.querySelectorAll("#nbDur .nbd").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.d===src.d)));
  document.getElementById("nbDot").setAttribute("aria-pressed", String(src.dots===1)); document.getElementById("nbDot2").setAttribute("aria-pressed", String(src.dots===2));
  document.getElementById("nbRest").setAttribute("aria-pressed", String(src.rest));
  document.getElementById("nbTrip").setAttribute("aria-pressed", String(!!src.trip));
  [["nbSharp","#"],["nbFlat","b"],["nbNat","n"]].forEach(([id,v])=>document.getElementById(id).setAttribute("aria-pressed", String(src.acc===v)));
  document.querySelectorAll(".nbmode").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.m===nb.mode))); document.getElementById("view-notation").dataset.mode=nb.mode;
  document.getElementById("nbPalLbl").textContent = edit? "Tools change the selected note ·" : "Next note ·";
  const marks=[["nbTie","tie"],["nbSlurS","slurS"],["nbSlurE","slurE"],["nbStacc","stacc"],["nbAcc","accent"],["nbTen","ten"],["nbFerm","ferm"]];
  marks.forEach(([id,k])=>{ const b=document.getElementById(id); b.disabled=!n; b.setAttribute("aria-pressed", String(!!(n && n[k]))); });
  const dy=document.getElementById("nbDyn"); dy.disabled=!n; dy.value= n&&n.dyn || "";
  const ch=document.getElementById("nbChord"), ly=document.getElementById("nbLyric"); ch.disabled=ly.disabled=!n;
  if(document.activeElement!==ch) ch.value= n&&n.chord || ""; if(document.activeElement!==ly) ly.value= n&&n.lyric || "";
  ["nbUp","nbDown","nbOctUp","nbOctDown","nbDel"].forEach(id=>document.getElementById(id).disabled=!n);
  const s=nb.song, b= nb.sel? nb.sel.b : s.bars.length-1, bar=s.bars[b];
  document.getElementById("nbBarLbl").textContent=`Bar ${b+1}`;
  document.querySelectorAll("#nbEnds .chip").forEach(c=>c.setAttribute("aria-pressed", String(c.dataset.v===(bar.end||"|"))));
  document.getElementById("nbRepStart").setAttribute("aria-pressed", String(bar.start==="|:"));
  document.querySelectorAll("#nbVolta .chip").forEach(c=>c.setAttribute("aria-pressed", String(c.dataset.v===(bar.volta||""))));
  document.getElementById("nbUndo").disabled=!nb.undo.length; document.getElementById("nbRedo").disabled=!nb.redo.length;
  document.getElementById("nbPlay").textContent = nb.play.on? "■ Stop" : "▶ Play";
}
function nbSetCur(k,v){
  const n=nbSelNote();
  if(nb.mode==="edit" && n){ nbSnap();
    if(k==="d") n.d=v; else if(k==="dots") n.dots= n.dots===v? 0 : v; else if(k==="rest") n.r=!n.r; else if(k==="acc") n.acc= n.acc===v? "" : v; else if(k==="trip") n.trip= n.trip? null : "t"+nbUid();
    if(!n.r && (k==="acc"||k==="rest")){ ctx(); play(nbWritten(n)-(nb.sound==="guitar"?12:0),0,0.5); }
    nbCommit(); return; }
  if(k==="d"){ nb.cur.d=v; nb.cur.dots=0; } else if(k==="dots") nb.cur.dots= nb.cur.dots===v? 0 : v; else if(k==="rest") nb.cur.rest=!nb.cur.rest; else if(k==="acc") nb.cur.acc= nb.cur.acc===v? "" : v; else if(k==="trip"){ nb.cur.trip=!nb.cur.trip; nb.tripOpen=null; }
  nbPalette();
}
/* ---- click on the score: select a note, or add one at the tapped pitch ---- */
function nbClick(ev, sys){
  const svg=sys.res.svg; const ctm=svg.getScreenCTM && svg.getScreenCTM(); if(!ctm) return;
  const pt=svg.createSVGPoint(); pt.x=ev.clientX; pt.y=ev.clientY; const p=pt.matrixTransform(ctm.inverse());
  const x=p.x, y=p.y-sys.res.yOff;
  // 1) a note near the tap?
  let best=null; sys.res.notes.forEach(n=>{ const ny0= n.rest? STOP+20 : n.y; const dx=Math.abs(x-(n.x+6)); let dy=Math.abs(y-ny0); if(!n.rest && n.stemEnd!==undefined){ const lo=Math.min(ny0,n.stemEnd), hi=Math.max(ny0,n.stemEnd); if(y>=lo && y<=hi) dy=Math.min(dy,4); } if(dx<13 && dy<14 && (!best || dx+dy<best.d)) best={n, d:dx+dy}; });
  if(best){ nb.sel={b:best.n.nbBar, i:best.n.nbI}; const n=nbSelNote(); if(n && !n.r){ ctx(); play(nbWritten(n)-(nb.sound==="guitar"?12:0),0,0.45); } nbRender(); return; }
  // 2) which bar? (between barlines)
  const bars=sys.res.ev.filter(e=>e.type==="bar" && e.nbBar!==undefined);
  let b=null, left=sys.res.xStart;
  for(const bl of bars){ if(x<=bl.x){ b=bl.nbBar; break; } left=bl.x; }
  if(b===null) b=sys.b1;
  if(y<STOP-70 || y>STOP+110) { if(nb.mode!=="view"){ nb.sel={b, i:nb.song.bars[b].ev.length-1}; nbRender(); } return; }
  if(nb.mode==="view"){ nbMsg("View mode: tap ✏️ Add to place notes, or tap a note to select it."); return; }
  if(nb.mode==="edit"){ nb.sel={b, i:nb.song.bars[b].ev.length-1}; nbRender(); return; }
  // pitch from the vertical position (half a line gap per step), with ledger lines both ways
  let step=Math.round((SBOT - y)/(GAP/2)); step=Math.max(-12, Math.min(18, step));
  const d=DIA_E4+step-((window.SCORE_CLEF==="bass")?12:0), letter=mod(d,7), oct=Math.floor(d/7);
  // insertion index inside the bar by x
  const inBar=sys.res.notes.filter(n=>n.nbBar===b); let i=-1; inBar.forEach(n=>{ if(n.x+6 < x) i=n.nbI; });
  nb.sel={b, i};
  if(nb.cur.rest) nbAddRest(); else nbAddPitch(letter, oct);
}
/* ---- playback ---- */
function nbFlat(fromBar){
  const s=nb.song, ev=[]; s.bars.forEach((bar,b)=>{ if(b===0 && bar.start==="|:") ev.push({type:"bar",kind:"|:"});
    bar.ev.forEach((n,i)=>ev.push({type:"n", rest:!!n.r, beats:nbBeats(n), tie:!!n.tie, ferm:!!n.ferm, accent:!!n.accent, stacc:!!n.stacc, midi:n.r?0:nbWritten(n), uid:n.uid, volta:i===0?bar.volta:"", nbBar:b}));
    const next=s.bars[b+1]; let kind=bar.end||"|"; if(next && next.start==="|:") kind= kind===":|"? ":|:" : "|:"; ev.push({type:"bar", kind}); });
  let order=playOrder(ev); if(fromBar){ const k=order.findIndex(n=>n.nbBar>=fromBar); order= k>=0? order.slice(k) : order; }
  return order;
}
function nbStop(){ nb.play.on=false; nb.play.timers.forEach(clearTimeout); nb.play.timers=[]; stopAll(); document.querySelectorAll("#nbScore .sc-on").forEach(g=>g.classList.remove("sc-on")); nbPalette(); }
function nbPlay(fromSel){
  if(nb.play.on){ nbStop(); return; }
  stopPlayback(); const c=ctx(); if(!c) return; const s=nb.song; const order=nbFlat(fromSel && nb.sel? nb.sel.b : 0); if(!order.length) return;
  nb.play.on=true; nbPalette(); markPracticed();
  const ti=timeInfo(s.time), unitQ=4/ti.den, barQ=ti.num*unitQ, compound=ti.den===8&&ti.num%3===0&&ti.num>=6, step=compound?1.5:unitQ, q=60/s.tempo;
  const clickOn=document.getElementById("nbClick").checked; const lead= clickOn? barQ*q : 0.1;
  if(clickOn) for(let b=0;b<barQ/step-1e-6;b++) click(0.05+b*step*q, b===0);
  const uidG={}; nb.sys.forEach(sy=>sy.res.notes.forEach(n=>{ if(n.uid) uidG[n.uid]=n.g; }));
  let t=0, held=false, prevUid=null;
  order.forEach(n=>{ const at=lead+t*q+0.05;
    if(!n.rest){ if(!held) play(n.midi-(nb.sound==="guitar"?12:0), at, n.accent?0.7:n.stacc?0.42:0.55); held=n.tie; } else held=false;
    nb.play.timers.push(setTimeout(()=>{ if(!nb.play.on) return; document.querySelectorAll("#nbScore .sc-on").forEach(g=>g.classList.remove("sc-on")); const g=uidG[n.uid]; if(g){ g.classList.add("sc-on"); const sysEl=g.closest(".nbsys"); if(sysEl && document.getElementById("nbFollow").checked){ try{ sysEl.scrollIntoView({block:"nearest", behavior:"smooth"}); }catch(e){} } } }, at*1000));
    t+= n.beats*(n.ferm?2:1); });
  if(clickOn){ for(let b=0; b*step < t-1e-6; b++){ const pb=(b*step)%barQ; click(lead+0.05+b*step*q, Math.abs(pb)<1e-6); } }
  nb.play.timers.push(setTimeout(()=>{ const loop=document.getElementById("nbLoop").checked; nbStop(); if(loop) nbPlay(fromSel); }, (lead+t*q)*1000+250));
}
/* ---- export / import ---- */
function nbExport(){ const ta=document.getElementById("nbIO"); ta.value=JSON.stringify(nb.song); ta.hidden=false; document.getElementById("nbIOrow").hidden=false; ta.select(); try{ navigator.clipboard.writeText(ta.value).then(()=>nbMsg("Copied the song as text. Paste it into a note or message to keep a backup."),()=>nbMsg("Select the text below and copy it.")); }catch(e){ nbMsg("Select the text below and copy it."); } }
function nbImport(){ const ta=document.getElementById("nbIO"); if(ta.hidden){ ta.hidden=false; document.getElementById("nbIOrow").hidden=false; ta.value=""; ta.placeholder="Paste a song exported from the Notation builder, then press Load"; ta.focus(); return; }
  try{ const sg=JSON.parse(ta.value); if(!sg.bars || !Array.isArray(sg.bars)) throw 0; sg.id="s"+Date.now().toString(36); sg.title=(sg.title||"Imported song"); sg.bars.forEach(b=>(b.ev||[]).forEach(n=>n.uid=nbUid())); nb.song=sg; nb.sel=null; nb.undo=[]; nbSaveSong(); nbRender(); nbMsg(`Loaded "${sg.title}".`); ta.hidden=true; document.getElementById("nbIOrow").hidden=true; }
  catch(e){ nbMsg("That text isn't a song from the Notation builder. Copy the whole exported text and try again."); } }
function nbMsg(t){ const m=document.getElementById("nbMsg"); m.textContent=t; clearTimeout(nb.msgT); nb.msgT=setTimeout(()=>{ m.textContent=""; }, 6000); }

/* ---- fretboard input ---- */
function nbFretTap(s,f){ const sound=OPEN[s]+f; const sp=nbSpell(sound+12); if(nb.mode==="edit" && nbSelNote()){ const n=nbSelNote(); nbSnap(); n.letter=sp.letter; n.oct=sp.oct; n.acc=sp.acc; n.r=false; ctx(); play(sound,0,0.5); nbCommit(); return; } nb.cur.rest=false; nbInsert({letter:sp.letter, oct:sp.oct, acc:sp.acc}); }

function nbBind(){
  const kk=document.getElementById("nbKey"); kk.innerHTML=""; [0,7,2,9,4,11,6,5,10,3,8,1].forEach(pc=>{ const info=scaleInfo(pc,"major"); const o=document.createElement("option"); o.value=pc; o.textContent=`${nname(info.pmaj[0])} major / ${nname(info.pmaj[5])} minor · ${info.sigCount? info.sigCount+(info.flats?"♭":"♯") : "no ♯/♭"} · Sa ${INDIAN_SCALE[pc]}`; kk.appendChild(o); });
  kk.onchange=()=>{ nbSnap(); nb.song.key=+kk.value; nbCommit(); };
  const tm=document.getElementById("nbTime"); NB_TIMES.forEach(t=>{ const o=document.createElement("option"); o.value=t; o.textContent= t==="C"?"C (common time, 4/4)": t==="cut"?"₵ (cut time, 2/2)": t; tm.appendChild(o); });
  tm.onchange=()=>{ nbSnap(); nb.song.time=tm.value; nb.song.pickup=0; nbCommit(); };
  document.getElementById("nbTempo").onchange=e=>{ nbSnap(); nb.song.tempo=Math.max(20,Math.min(300,+e.target.value||80)); nbCommit(); };
  document.getElementById("nbPickup").onchange=e=>{ nbSnap(); nb.song.pickup=+e.target.value; nbCommit(); };
  document.getElementById("nbTitleIn").onchange=e=>{ nb.song.title=e.target.value.trim()||"Untitled song"; nbCommit(); };
  document.getElementById("nbSongs").onchange=e=>{ nbStop(); nbLoad(e.target.value); nbRender(); };
  document.getElementById("nbNew").onclick=()=>{ nbStop(); nb.song=nbNewSong(); nb.sel={b:0,i:-1}; nb.undo=[]; nbSaveSong(); nbRender(); document.getElementById("nbTitleIn").focus(); nbMsg("New song: choose the key and time signature first, then tap the staff to add notes."); };
  document.getElementById("nbDupSong").onclick=()=>{ const c=JSON.parse(JSON.stringify(nb.song)); c.id="s"+Date.now().toString(36); c.title=nb.song.title+" (copy)"; nb.song=c; nbSaveSong(); nbRender(); nbMsg("Duplicated."); };
  document.getElementById("nbDelSong").onclick=()=>{ const b=document.getElementById("nbDelSong"); if(b.dataset.c!=="1"){ b.dataset.c="1"; b.textContent="Press again to delete"; setTimeout(()=>{ b.dataset.c=""; b.textContent="Delete song"; },4000); return; }
    const l=nbSongs().filter(x=>x.id!==nb.song.id); store.set("nbSongs",l); b.dataset.c=""; b.textContent="Delete song"; nbLoad((l[0]||nbDemo()).id); if(!l.length){ store.set("nbSongs",[nb.song]); } nbRender(); nbMsg("Song deleted."); };
  document.getElementById("nbExport").onclick=nbExport; document.getElementById("nbImport").onclick=nbImport;
  document.getElementById("nbIOload").onclick=nbImport; document.getElementById("nbIOclose").onclick=()=>{ document.getElementById("nbIO").hidden=true; document.getElementById("nbIOrow").hidden=true; };
  document.querySelectorAll(".nbmode").forEach(b=>b.onclick=()=>{ nb.mode=b.dataset.m; store.set("nbMode",nb.mode); nbPalette(); nbMsg(nb.mode==="add"? "Add mode: tap the staff to add a note after the highlighted one. Scrolling is safe; only a quick tap adds." : nb.mode==="edit"? "Edit mode: tap a note to select it, then change it with the toolbar or the Note panel." : "View mode: scroll and look. Tapping a note just selects and plays it."); });
  document.querySelectorAll("#nbDur .nbd").forEach(b=>b.onclick=()=>nbSetCur("d", b.dataset.d));
  document.getElementById("nbDot").onclick=()=>nbSetCur("dots",1); document.getElementById("nbDot2").onclick=()=>nbSetCur("dots",2);
  document.getElementById("nbRest").onclick=()=>{ if(nb.mode!=="edit"){ nbAddRestBtn(); } else nbSetCur("rest"); };
  document.getElementById("nbTrip").onclick=()=>nbSetCur("trip");
  document.getElementById("nbSharp").onclick=()=>nbSetCur("acc","#"); document.getElementById("nbFlat").onclick=()=>nbSetCur("acc","b"); document.getElementById("nbNat").onclick=()=>nbSetCur("acc","n");
  [["nbTie","tie"],["nbSlurS","slurS"],["nbSlurE","slurE"],["nbStacc","stacc"],["nbAcc","accent"],["nbTen","ten"],["nbFerm","ferm"]].forEach(([id,k])=>document.getElementById(id).onclick=()=>nbSetProp(k));
  document.getElementById("nbDyn").onchange=e=>nbSetProp("dyn", e.target.value);
  document.getElementById("nbChord").onchange=e=>nbSetProp("chord", e.target.value.trim());
  document.getElementById("nbLyric").onchange=e=>nbSetProp("lyric", e.target.value.trim());
  document.getElementById("nbUp").onclick=()=>nbMove(1); document.getElementById("nbDown").onclick=()=>nbMove(-1);
  document.getElementById("nbOctUp").onclick=()=>nbMove(7); document.getElementById("nbOctDown").onclick=()=>nbMove(-7);
  document.getElementById("nbDel").onclick=nbDelete;
  document.getElementById("nbPrev").onclick=()=>nbStep(-1); document.getElementById("nbNext").onclick=()=>nbStep(1);
  document.getElementById("nbUndo").onclick=nbUndo; document.getElementById("nbRedo").onclick=nbRedo;
  [["nbBarAdd","add"],["nbBarIns","insert"],["nbBarDup","dup"],["nbBarDel","delete"],["nbBarClear","clear"],["nbBarFill","fill"]].forEach(([id,op])=>document.getElementById(id).onclick=()=>nbBarOp(op));
  document.querySelectorAll("#nbEnds .chip").forEach(c=>c.onclick=()=>nbBarProp("end", c.dataset.v));
  document.getElementById("nbRepStart").onclick=()=>nbBarProp("start","|:");
  document.querySelectorAll("#nbVolta .chip").forEach(c=>c.onclick=()=>{ nbSnap(); const s=nb.song, b= nb.sel? nb.sel.b : s.bars.length-1; s.bars[b].volta=c.dataset.v; nbCommit(); });
  document.getElementById("nbPlay").onclick=()=>nbPlay(false); document.getElementById("nbPlayFrom").onclick=()=>{ if(nb.play.on) nbStop(); nbPlay(true); };
  document.getElementById("nbTabT").checked=nb.tab; document.getElementById("nbTabT").onchange=e=>{ nb.tab=e.target.checked; store.set("nbTab",nb.tab); nbRender(); };
  document.getElementById("nbSarT").checked=nb.sar; document.getElementById("nbSarT").onchange=e=>{ nb.sar=e.target.checked; store.set("nbSar",nb.sar); nbRender(); };
  document.getElementById("nbCountT").onchange=e=>{ nb.counts=e.target.checked; nbRender(); };
  document.getElementById("nbPerSel").value=nb.per; document.getElementById("nbPerSel").onchange=e=>{ nb.per=e.target.value; store.set("nbPer",nb.per); nbRender(); };
  document.getElementById("nbZoomSel").value=String(nb.zoom); document.getElementById("nbZoomSel").onchange=e=>{ nb.zoom=+e.target.value; store.set("nbZoom",nb.zoom); nbRender(); };
  document.getElementById("nbSound").value=nb.sound; document.getElementById("nbSound").onchange=e=>{ nb.sound=e.target.value; store.set("nbSound",nb.sound); };
  buildBoard(document.getElementById("nbBoard"), nbFretTap);
  document.addEventListener("keydown", e=>{
    if(document.getElementById("view-notation").hidden) return; if(e.target.closest && e.target.closest("input,select,textarea")) return;
    const k=e.key, ctrl=e.ctrlKey||e.metaKey;
    if(ctrl && (k==="z"||k==="Z")){ e.preventDefault(); if(e.shiftKey) nbRedo(); else nbUndo(); return; }
    if(ctrl && (k==="y"||k==="Y")){ e.preventDefault(); nbRedo(); return; }
    if(/^[a-gA-G]$/.test(k)){ e.preventDefault(); const letter=LETTERS.indexOf(k.toUpperCase()); const ref=nbSelNote(); const refD= ref && !ref.r? dia(ref.letter,ref.oct) : dia(6,4);
      let best=null; for(let o=2;o<=7;o++){ const d=dia(letter,o); if(!best || Math.abs(d-refD)<Math.abs(best-refD)) best=d; } nb.cur.rest=false; nbAddPitch(letter, Math.floor(best/7)); return; }
    const durKey={"7":"w","6":"h","5":"q","4":"e","3":"s"}; if(durKey[k]){ nbSetCur("d", durKey[k]); return; }
    if(k==="."){ nbSetCur("dots",1); return; }
    if(k==="r"||k==="R"){ nbAddRestBtn(); return; }
    if(k==="#"){ nbSetCur("acc","#"); return; } if(k==="-"){ nbSetCur("acc","b"); return; } if(k==="="){ nbSetCur("acc","n"); return; }
    if(k==="t"||k==="T"){ nbSetProp("tie"); return; }
    if(k==="ArrowUp"){ e.preventDefault(); nbMove(e.shiftKey?7:1); return; } if(k==="ArrowDown"){ e.preventDefault(); nbMove(e.shiftKey?-7:-1); return; }
    if(k==="ArrowLeft"){ e.preventDefault(); nbStep(-1); return; } if(k==="ArrowRight"){ e.preventDefault(); nbStep(1); return; }
    if(k==="Backspace"||k==="Delete"){ e.preventDefault(); nbDelete(); return; }
    if(k==="|"){ nbBarOp("add"); return; }
    if(k===" "){ e.preventDefault(); nbPlay(false); return; }
  });
  window.addEventListener("resize", ()=>{ if(!document.getElementById("view-notation").hidden && nb.per==="auto"){ clearTimeout(nb.rt); nb.rt=setTimeout(nbRender,200); } });
}
function nbAddRestBtn(){ const was=nb.cur.rest; nb.cur.rest=true; nbAddRest(); nb.cur.rest=was; nbPalette(); }
function nbOpen(){ if(!nb.song){ const id=store.get("nbCur",null); nbLoad(id || nbSongs()[0].id); if(!nb.sel){ const b=nb.song.bars.length-1; nb.sel={b, i:nb.song.bars[b].ev.length-1}; } } nbRender(); }

function nbIcon(kind){
  const svg=el("svg",{viewBox: kind==="r"? "0 0 20 44" : "0 0 30 44","aria-hidden":"true"});
  if(kind==="r"){ glyph(svg,"rq",5,22); return svg; }
  const hx=3, hy=36; glyph(svg, kind==="w"?"whole": kind==="h"?"half":"head", hx, hy);
  if(kind!=="w"){ const sx=hx+11.2; el("line",{x1:sx,x2:sx,y1:hy-2,y2:5,stroke:"currentColor","stroke-width":1.6},svg);
    if(kind==="e"||kind==="s") glyph(svg, kind==="e"?"flagUp":"flag16Up", sx-0.8, 5); }
  return svg;
}
function nbUI(){
  document.querySelectorAll("#nbDur .nbd").forEach(b=>{ b.textContent=""; b.appendChild(nbIcon(b.dataset.d)); });
  const r=document.getElementById("nbRest"); r.textContent=""; r.appendChild(nbIcon("r"));
  nb.mode=store.get("nbMode","view"); if(!["view","add","edit"].includes(nb.mode)) nb.mode="view";
  const pane=p=>{ document.querySelectorAll(".nbtabs .ptab").forEach(t=>t.setAttribute("aria-selected", String(t.dataset.np===p)));
    document.querySelectorAll(".nbpane").forEach(x=>x.hidden= x.dataset.np!==p); store.set("nbPane",p); };
  document.querySelectorAll(".nbtabs .ptab").forEach(t=>t.onclick=()=>pane(t.dataset.np));
  pane(store.get("nbPane","note"));
  // a new song starts in Add mode with its settings open
  const nw=document.getElementById("nbNew"), old=nw.onclick;
  nw.onclick=()=>{ old(); nb.mode="add"; store.set("nbMode","add"); document.getElementById("nbSongMenu").open=true; nbPalette(); };
}
nbBind(); nbUI();
/* =================== SONG COACH =================== */
/* A library of public-domain melodies, written as guitar music is written (an octave above the sound).
   Bars are separated by "|". A token is  duration[.]:pitch[~]  — w h q e s, "." for dotted, prefix t for a triplet,
   pitch = letter, optional # b n, octave; the key signature applies by itself. "[Chord]" puts a chord symbol on the next note. */
const SC_LIB=[
 {id:"twinkle", title:"Twinkle, Twinkle, Little Star", by:"Traditional (French melody, 1761)", key:0, time:"4/4", tempo:96, pickup:0, level:1,
  bars:"[C]q:C4 q:C4 q:G4 q:G4 | [F]q:A4 q:A4 [C]h:G4 | [F]q:F4 q:F4 [C]q:E4 q:E4 | [G]q:D4 q:D4 [C]h:C4 | [C]q:G4 q:G4 [F]q:F4 q:F4 | [C]q:E4 q:E4 [G]h:D4 | [C]q:G4 q:G4 [F]q:F4 q:F4 | [C]q:E4 q:E4 [G]h:D4 | [C]q:C4 q:C4 q:G4 q:G4 | [F]q:A4 q:A4 [C]h:G4 | [F]q:F4 q:F4 [C]q:E4 q:E4 | [G]q:D4 q:D4 [C]h:C4"},
 {id:"mary", title:"Mary Had a Little Lamb", by:"Traditional (USA, 1830s)", key:0, time:"4/4", tempo:100, pickup:0, level:1,
  bars:"[C]q:E4 q:D4 q:C4 q:D4 | q:E4 q:E4 h:E4 | [G]q:D4 q:D4 h:D4 | [C]q:E4 q:G4 h:G4 | q:E4 q:D4 q:C4 q:D4 | q:E4 q:E4 q:E4 q:E4 | [G]q:D4 q:D4 q:E4 q:D4 | [C]w:C4"},
 {id:"london", title:"London Bridge Is Falling Down", by:"Traditional (England)", key:0, time:"4/4", tempo:100, pickup:0, level:1,
  bars:"[C]q.:G4 e:A4 q:G4 q:F4 | q:E4 q:F4 h:G4 | [G]q:D4 q:E4 h:F4 | [C]q:E4 q:F4 h:G4 | q.:G4 e:A4 q:G4 q:F4 | q:E4 q:F4 h:G4 | [G]h:D4 [C]h:G4 | q:E4 h.:C4"},
 {id:"frere", title:"Frère Jacques", by:"Traditional (France)", key:7, time:"4/4", tempo:100, pickup:0, level:1,
  bars:"[G]q:G4 q:A4 q:B4 q:G4 | q:G4 q:A4 q:B4 q:G4 | q:B4 q:C5 h:D5 | q:B4 q:C5 h:D5 | e:D5 e:E5 e:D5 e:C5 q:B4 q:G4 | e:D5 e:E5 e:D5 e:C5 q:B4 q:G4 | q:G4 [D]q:D4 [G]h:G4 | q:G4 [D]q:D4 [G]h:G4"},
 {id:"row", title:"Row, Row, Row Your Boat", by:"Traditional (USA, 1852)", key:0, time:"6/8", tempo:100, pickup:0, level:2,
  bars:"[C]q.:C4 q.:C4 | q:C4 e:D4 q.:E4 | q:E4 e:D4 q:E4 e:F4 | h.:G4 | e:C5 e:C5 e:C5 e:G4 e:G4 e:G4 | e:E4 e:E4 e:E4 e:C4 e:C4 e:C4 | [G]q:G4 e:F4 q:E4 e:D4 | [C]h.:C4"},
 {id:"ode", title:"Ode to Joy", by:"Ludwig van Beethoven (1824)", key:2, time:"4/4", tempo:104, pickup:0, level:2,
  bars:"[D]q:F4 q:F4 q:G4 q:A4 | [A]q:A4 q:G4 q:F4 q:E4 | [D]q:D4 q:D4 q:E4 q:F4 | [A]q.:F4 e:E4 h:E4 | [D]q:F4 q:F4 q:G4 q:A4 | [A]q:A4 q:G4 q:F4 q:E4 | [D]q:D4 q:D4 q:E4 q:F4 | [A]q.:E4 e:D4 [D]h:D4 | [A]q:E4 q:E4 [D]q:F4 q:D4 | [A]q:E4 e:F4 e:G4 [D]q:F4 q:D4 | [A]q:E4 e:F4 e:G4 [D]q:F4 [A]q:E4 | [D]q:D4 q:E4 [A]h:A3 | [D]q:F4 q:F4 q:G4 q:A4 | [A]q:A4 q:G4 q:F4 q:E4 | [D]q:D4 q:D4 q:E4 q:F4 | [A]q.:E4 e:D4 [D]h:D4"},
 {id:"birthday", title:"Happy Birthday to You", by:"Mildred and Patty Hill (tune, 1893)", key:0, time:"3/4", tempo:100, pickup:1, level:2,
  bars:"e.:G4 s:G4 | [C]q:A4 q:G4 q:C5 | [G]h:B4 e.:G4 s:G4 | q:A4 q:G4 q:D5 | [C]h:C5 e.:G4 s:G4 | [C7]q:G5 q:E5 q:C5 | [F]q:B4 q:A4 e.:F5 s:F5 | [C]q:E5 q:C5 [G]q:D5 | [C]h:C5"},
 {id:"jingle", title:"Jingle Bells (chorus)", by:"James Lord Pierpont (1857)", key:7, time:"4/4", tempo:116, pickup:0, level:2,
  bars:"[G]q:B4 q:B4 h:B4 | q:B4 q:B4 h:B4 | q:B4 q:D5 q.:G4 e:A4 | w:B4 | [C]q:C5 q:C5 q.:C5 e:C5 | [G]q:C5 q:B4 q:B4 e:B4 e:B4 | [A7]q:B4 q:A4 q:A4 q:B4 | [D7]h:A4 h:D5 | [G]q:B4 q:B4 h:B4 | q:B4 q:B4 h:B4 | q:B4 q:D5 q.:G4 e:A4 | w:B4 | [C]q:C5 q:C5 q.:C5 e:C5 | [G]q:C5 q:B4 q:B4 e:B4 e:B4 | [D7]q:D5 q:D5 q:C5 q:A4 | [G]w:G4"},
 {id:"auld", title:"Auld Lang Syne (verse)", by:"Traditional (Scotland)", key:5, time:"4/4", tempo:80, pickup:1, level:2,
  bars:"[F]q:C4 | q.:F4 e:F4 q:F4 q:A4 | [C]q.:G4 e:F4 q:G4 q:A4 | [F]q.:F4 e:F4 q:A4 q:C5 | [B♭]h.:D5 q:D5 | [F]q.:C5 e:A4 q:A4 q:F4 | [C]q.:G4 e:F4 q:G4 q:A4 | [Dm]q.:F4 e:D4 [B♭]q:D4 [C]q:C4 | [F]h.:F4"},
 {id:"amazing", title:"Amazing Grace", by:"Traditional tune “New Britain” (1829)", key:7, time:"3/4", tempo:80, pickup:1, level:2,
  bars:"q:D4 | [G]h:G4 e:B4 e:G4 | h:B4 q:A4 | [C]h:G4 q:E4 | [G]h:D4 q:D4 | h:G4 e:B4 e:G4 | h:B4 q:A4 | [D]h.:D5~ | h:D5 q:B4 | [G]h:D5 e:B4 e:G4 | h:B4 q:A4 | [C]h:G4 q:E4 | [G]h:D4 q:D4 | h:G4 e:B4 e:G4 | [D]h:B4 q:A4 | [G]h.:G4~ | h:G4"},
 {id:"silent", title:"Silent Night", by:"Franz Xaver Gruber (1818)", key:0, time:"3/4", tempo:72, pickup:0, level:2,
  bars:"[C]q.:G4 e:A4 q:G4 | h.:E4 | q.:G4 e:A4 q:G4 | h.:E4 | [G]h:D5 q:D5 | h.:B4 | [C]h:C5 q:C5 | h.:G4 | [F]h:A4 q:A4 | q.:C5 e:B4 q:A4 | [C]q.:G4 e:A4 q:G4 | h.:E4 | [F]h:A4 q:A4 | q.:C5 e:B4 q:A4 | [C]q.:G4 e:A4 q:G4 | h.:E4 | [G]h:D5 q:D5 | q.:F5 e:D5 q:B4 | [C]h.:C5 | h.:E5 | q:C5 [G]q:G4 [C]q:E4 | [G]q.:G4 e:F4 q:D4 | [C]h.:C4~ | h.:C4"},
 {id:"greensleeves", title:"Greensleeves", by:"Traditional (England, 16th century)", key:0, minor:true, time:"3/4", tempo:84, pickup:1, level:3,
  bars:"q:A4 | [Am]h:C5 q:D5 | [G]q.:E5 e:F5 q:E5 | [F]h:D5 q:B4 | [E]q.:G4 e:A4 q:B4 | [Am]h:C5 q:A4 | q.:A4 e:G#4 q:A4 | [E]h:B4 q:G#4 | h:E4 q:A4 | [Am]h:C5 q:D5 | [G]q.:E5 e:F5 q:E5 | [F]h:D5 q:B4 | [E]q.:G4 e:A4 q:B4 | [Am]q.:C5 e:B4 q:A4 | [E]q.:G#4 e:F#4 q:G#4 | [Am]h.:A4~ | h:A4"},
 {id:"elise", title:"Für Elise (opening)", by:"Ludwig van Beethoven (1810)", key:0, minor:true, time:"3/8", tempo:60, pickup:0.5, level:3,
  bars:"s:E5 s:D#5 | s:E5 s:D#5 s:E5 s:B4 s:Dn5 s:C5 | [Am]e:A4 s:r s:C4 s:E4 s:A4 | [E]e:B4 s:r s:E4 s:G#4 s:B4 | [Am]e:C5 s:r s:E4 s:E5 s:D#5 | s:E5 s:D#5 s:E5 s:B4 s:Dn5 s:C5 | [Am]e:A4 s:r s:C4 s:E4 s:A4 | [E]e:B4 s:r s:E4 s:C5 s:B4 | [Am]q:A4"}
];

/* parse a library or Claude-written song into the Notation builder's model; returns {song, problems} */
function scParse(def){
  const song={id:def.id||("s"+Date.now().toString(36)), title:def.title||"Untitled song", by:def.by||"", key:mod(def.key||0,12), minor:!!def.minor, time:def.time||"4/4", tempo:def.tempo||90, pickup:def.pickup||0, bars:[], src:def.src||"lib", note:def.note||"", updated:Date.now()};
  if(!NB_TIMES.includes(song.time)) song.time="4/4";
  const keysig=scaleInfo(song.key,"major").keysig; const problems=[];
  const barStrs=Array.isArray(def.bars)? def.bars : String(def.bars).split("|");
  let trip=null;
  barStrs.forEach((bs,bi)=>{
    const ev=[]; let chord=""; const bm={start:"",end:"",volta:""};
    String(bs).trim().split(/\s+/).filter(Boolean).forEach(tok0=>{
      if(tok0==="repeat-start"){ bm.start="|:"; return; } if(tok0==="repeat-end"){ bm.end=":|"; return; } if(tok0==="ending-1"||tok0==="ending-2"){ bm.volta=tok0.slice(-1); return; }
      let tok=tok0; const ch=/^\[([^\]]{1,12})\](.*)$/.exec(tok); if(ch){ chord=ch[1].replace(/^([A-G])b/,"$1♭").replace(/^([A-G])#/,"$1♯"); tok=ch[2]; if(!tok) return; }
      const m=/^(t?)([whqes])(\.{0,2}):(r|([A-G])([#bn]?)(\d))(~?)$/.exec(tok);
      if(!m){ problems.push(`bar ${bi+1}: "${tok}"`); return; }
      const n={uid:nbUid(), d:m[2], dots:m[3].length, r:m[4]==="r", letter:6, oct:4, acc:""};
      if(!n.r){ n.letter=LETTERS.indexOf(m[5]); n.oct=+m[7]; const a=m[6]; const want= a==="#"?1: a==="b"?-1: a==="n"?0 : null;
        if(want!==null){ const ks=keysig[n.letter]||0; n.acc= want===ks && a!=="n" ? "" : a; if(a==="n" && !ks) n.acc="n"; } }
      if(m[8]) n.tie=true;
      if(m[1]){ if(!trip || trip.count>=3) trip={id:"t"+nbUid(), count:0}; n.trip=trip.id; trip.count++; } else trip=null;
      if(chord){ n.chord=chord; chord=""; }
      ev.push(n);
    });
    if(ev.length) song.bars.push({ev, end:bm.end||"|", start:bm.start, volta:bm.volta});
  });
  if(!song.bars.length) song.bars.push({ev:[],end:"|",start:"",volta:""});
  if(song.bars[song.bars.length-1].end!==":|") song.bars[song.bars.length-1].end="|.";
  // bars that don't add up (the last bar may be short when there is a pickup)
  const q=nbBarQ(song); song.bars.forEach((b,i)=>{ const f=nbFill(song,i), c=nbCap(song,i); if(f>c+1e-6 || (f<c-1e-6 && i<song.bars.length-1)) problems.push(`bar ${i+1} has ${+f.toFixed(2)} of ${c} beats`); });
  return {song, problems};
}

const sc = { song:null, mode: store.get("scMode","read"), step:0, steps:[], play:{on:false, timers:[], key:null}, sample:null, asking:false, saved:false, tab:null };

/* helpers that work on any song (the builder's helpers read nb.song) */
function scWith(song, fn){ const o=nb.song, os=nb.sel; nb.song=song; nb.sel=null; try{ return fn(); } finally { nb.song=o; nb.sel=os; } }
function scWritten(song,n){ return scWith(song,()=>nbWritten(n)); }
function scNoteName(song,n){ const m=scWritten(song,n); const flats=scaleInfo(song.key,"major").flats; const a=mod(m,12);
  const nm= n.acc? LETTERS[n.letter]+({"#":"♯","b":"♭","n":""})[n.acc] : (isNat(a)? LETTERS[n.letter] : (flats?FLAT:SHARP)[a]);
  return nm; }
function scPcName(song,pc){ return (scaleInfo(song.key,"major").flats?FLAT:SHARP)[mod(pc,12)]; }
function scTonic(song){ return song.minor? mod(song.key+9,12) : song.key; }
function scKeyName(song){ const info=scaleInfo(song.key,"major"); return song.minor? `${nname(info.pmaj[5])} minor` : `${nname(info.pmaj[0])} major`; }
const SC_INT=["unison","half step","whole step","minor 3rd","major 3rd","4th","tritone","5th","minor 6th","major 6th","minor 7th","major 7th","octave"];
const SC_DNAME={w:"whole note",h:"half note",q:"quarter note",e:"eighth note",s:"16th note"};
function scDurName(n){ return (n.dots===2?"double-dotted ":n.dots?"dotted ":"")+SC_DNAME[n.d]+(n.trip?" (triplet)":""); }
function scUnit(song){ const ti=timeInfo(song.time); return ti.den===8? 0.5 : ti.den===2? 2 : 1; } // quarter beats per count
function scUnitName(song){ const ti=timeInfo(song.time); return ti.den===8? "eighth note" : ti.den===2? "half note" : "quarter note"; }
function scFmt(x){ const r=Math.round(x*100)/100; const G={0.25:"¼",0.5:"½",0.75:"¾",0.33:"⅓",0.67:"⅔",0.17:"⅙"}; const w=Math.floor(r+1e-9), f=Math.round((r-w)*100)/100; return f? ((w?w:"")+(G[f]||("."+String(f).slice(2)))) : String(w); }
function scCount(song, onsetQ){ const u=onsetQ/scUnit(song); const w=Math.floor(u+1e-6), f=u-w;
  if(Math.abs(f)<0.02) return String(w+1); if(Math.abs(f-0.5)<0.02) return "&"; if(Math.abs(f-0.25)<0.02) return "e"; if(Math.abs(f-0.75)<0.02) return "a"; if(Math.abs(f-1/3)<0.03) return "trip"; if(Math.abs(f-2/3)<0.03) return "let"; return "·"; }

/* everything the guides need, worked out once per song */
function scAnalyze(song){
  const info=scaleInfo(song.key,"major"), ti=timeInfo(song.time), barQ=nbBarQ(song);
  const notes=[]; // {n,b,i,onset,written,sound}
  song.bars.forEach((bar,b)=>{ let t= (b===0 && song.pickup)? barQ-song.pickup : 0; bar.ev.forEach((n,i)=>{ const w=n.r?null:scWritten(song,n); notes.push({n,b,i,onset:t,written:w,sound:w===null?null:w-12}); t+=nbBeats(n); }); });
  const pitched=notes.filter(x=>!x.n.r);
  const tabs=nbTab(pitched.map(x=>x.sound)); pitched.forEach((x,k)=>{ const t=x.n.tb; x.tab= t && OPEN[t.s]!==undefined && OPEN[t.s]+t.f===x.sound ? t : tabs[k]; });  // a place chosen in the notation editor wins
  const tabMap={}; pitched.forEach(x=>{ tabMap[x.n.uid]=x.tab; });
  // phrases
  const avg= notes.length/Math.max(1,song.bars.length);
  let size= avg>6 || barQ<=1.5? 2 : 4; if(song.bars.length/size>10) size*=2; if(song.bars.length<=4) size=song.bars.length;
  const phrases=[]; let start=0;
  if(song.pickup && song.bars.length>size){ phrases.push([0,size]); start=size+1; } // pickup joins the first phrase
  for(let b=start;b<song.bars.length;b+=size) phrases.push([b, Math.min(song.bars.length-1,b+size-1)]);
  const sig=(b0,b1)=>song.bars.slice(b0,b1+1).map(bar=>bar.ev.map(n=>[n.d,n.dots,n.r,n.letter,n.oct,n.acc,n.trip?1:0].join("")).join(",")).join("|");
  const phr=phrases.map(([b0,b1],k)=>{ let same=null; for(let j=0;j<k;j++){ if(phrases[j][1]-phrases[j][0]===b1-b0 && sig(...phrases[j])===sig(b0,b1)){ same=j; break; } } return {b0,b1,same}; });
  // order of play
  const order=scWith(song,()=>nbFlat(0)); const seq=[]; order.forEach(o=>{ if(!seq.length || seq[seq.length-1]!==o.nbBar) seq.push(o.nbBar); });
  const runs=[]; seq.forEach(b=>{ const r=runs[runs.length-1]; if(r && b===r[1]+1) r[1]=b; else runs.push([b,b]); });
  return {info, ti, barQ, notes, pitched, tabMap, phrases:phr, runs, order};
}

/* ---- rendering a score for a step ---- */
function scScore(box, song, A, b0, b1, hl){
  box.innerHTML=""; sc.uidG={};
  const w=box.clientWidth || Math.max(300, window.innerWidth-70); const per = w<250? 1 : w<600? 2 : w<900? 3 : 4;
  for(let s0=b0; s0<=b1; s0+=per){
    const s1=Math.min(b1, s0+per-1);
    const ev=scWith(song,()=>nbEventsForBars(s0,s1,{tab:A.tabMap})).filter(e=>e.type!=="sp" || !song.bars[e.nbBar].ev.length);
    ev.forEach(e=>{ if(e.type==="n"){ e.sel= !!(hl && hl.has(e.uid)); e.warn=false; } });
    const res=scoreSVG({time:song.time, key:song.key, events:ev, group:NB_GROUP[song.time], pickup: s0===0? song.pickup : 0, label:`${song.title}, bars ${s0+1} to ${s1+1}`}, {hideTime: s0>0, barNum:String(s0+1), tab:true, sargam: sc.mode==="read"});
    res.svg.style.width=res.width+"px"; res.svg.style.maxWidth="100%"; res.svg.style.height="auto";
    const wrap=document.createElement("div"); wrap.className="scsys"; wrap.appendChild(res.svg); box.appendChild(wrap);
    res.notes.forEach(n=>{ if(n.uid) sc.uidG[n.uid]=n.g; });
  }
}
/* fretboard marks for a set of notes: numbered in the order they are played */
function scMarks(song, A, list, showOrder){
  const tonic=scTonic(song), seen={}, marks=[]; let k=0;
  list.forEach(x=>{ if(x.n.r || !x.tab) return; k++; const key=x.tab.s+"-"+x.tab.f;
    if(seen[key]){ if(showOrder && seen[key].badge.length<6) seen[key].badge+= "·"+k; return; }
    const pc=mod(x.sound,12); const m={s:x.tab.s, f:x.tab.f, cls: pc===tonic? "root":"note", label: scNoteName(song,x.n), pc, badge: showOrder? String(k) : null}; seen[key]=m; marks.push(m); });
  return marks;
}
function scFinger(f, base){ return f===0? 0 : Math.max(1, Math.min(4, f-base+1)); }
function scBase(list){ const fr=list.filter(x=>x.tab && x.tab.f>0).map(x=>x.tab.f); return fr.length? Math.min(...fr) : 1; }

/* ---- playback ---- */
function scStop(){ sc.play.on=false; sc.play.timers.forEach(clearTimeout); sc.play.timers=[]; stopAll(); document.querySelectorAll("#view-songs .sc-on").forEach(g=>g.classList.remove("sc-on")); const k=sc.play.key; sc.play.key=null; if(k) scActionsUI(); }
function scPlay(key, b0, b1, o={}){
  if(sc.play.on){ const same=sc.play.key===key; scStop(); if(same) return; }
  stopPlayback(); const c=ctx(); if(!c) return; const song=sc.song; if(!song) return;
  let order;
  if(b0===0 && b1===song.bars.length-1 && !o.noRepeats) order=scWith(song,()=>nbFlat(0));
  else { order=[]; for(let b=b0;b<=b1;b++) song.bars[b].ev.forEach(n=>order.push({type:"n", rest:!!n.r, beats:nbBeats(n), tie:!!n.tie, ferm:!!n.ferm, accent:!!n.accent, stacc:!!n.stacc, midi:n.r?0:scWritten(song,n), uid:n.uid, nbBar:b})); }
  if(!order.length) return;
  sc.play.on=true; sc.play.key=key; scActionsUI(); markPracticed();
  const ti=timeInfo(song.time), unitQ=4/ti.den, barQ=ti.num*unitQ, compound=ti.den===8&&ti.num%3===0&&ti.num>=6, step=compound?1.5:unitQ;
  const q=60/(song.tempo*(o.pct||100)/100);
  const lead=barQ*q; for(let b=0;b<barQ/step-1e-6;b++) click(0.05+b*step*q, b===0);
  // where the passage starts inside its bar (a pickup starts late)
  let t= (b0===0 && song.pickup)? 0 : 0, held=false; const startOff=(order[0].nbBar===0 && song.pickup)? barQ-song.pickup : 0;
  order.forEach(n=>{ const at=lead+t*q+0.05;
    if(!n.rest){ if(!held){ if(o.rhythm) click(at, true); else play(n.midi-12, at, n.accent?0.7:n.stacc?0.42:0.55); } held=n.tie; } else held=false;
    sc.play.timers.push(setTimeout(()=>{ if(!sc.play.on) return; document.querySelectorAll("#view-songs .sc-on").forEach(g=>g.classList.remove("sc-on")); const g=sc.uidG && sc.uidG[n.uid]; if(g) g.classList.add("sc-on"); }, at*1000));
    t+= n.beats*(n.ferm?2:1); });
  if(o.clicks!==false && !o.rhythm){ for(let b=0; b*step < t-1e-6; b++){ const pb=(startOff+b*step)%barQ; click(lead+0.05+b*step*q, Math.abs(pb)<1e-6); } }
  if(o.rhythm){ for(let b=0; b*step < t-1e-6; b++){ const pb=(startOff+b*step)%barQ; if(Math.abs(pb)<1e-6) click(lead+0.05+b*step*q, false); } }
  sc.play.timers.push(setTimeout(()=>{ const loop=o.loop; scStop(); if(loop && sc.song===song) scPlay(key,b0,b1,o); }, (lead+t*q)*1000+250));
}
function scPlayScale(key){
  if(sc.play.on){ const same=sc.play.key===key; scStop(); if(same) return; }
  stopPlayback(); if(!ctx()) return; const song=sc.song, A=sc.A;
  const lo=Math.min(...A.pitched.map(x=>x.sound)); let root=scTonic(song); let start=lo-mod(lo-root,12); if(start<40) start+=12;
  const steps= song.minor? [0,2,3,5,7,8,10,12] : [0,2,4,5,7,9,11,12];
  const seq=steps.map(s=>start+s).concat(steps.slice(0,-1).reverse().map(s=>start+s));
  sc.play.on=true; sc.play.key=key; scActionsUI(); const q=60/Math.min(song.tempo,90);
  seq.forEach((m,k)=>play(m, 0.1+k*q*0.5, 0.5));
  sc.play.timers.push(setTimeout(()=>scStop(), (0.1+seq.length*q*0.5)*1000+400));
}

/* ---- building the steps ---- */
function scTable(rows, head){ return `<div class="sctable"><table class="gt"><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
function scBarsLbl(b0,b1){ return b0===b1? `bar ${b0+1}` : `bars ${b0+1}–${b1+1}`; }
function scReadSteps(song, A){
  const S=[], info=A.info, ti=A.ti, unit=scUnit(song), uname=scUnitName(song), last=song.bars.length-1;
  const keyN=scKeyName(song), tonic=scTonic(song);
  const all=(b0=0,b1=last)=>({b0,b1});
  // 1 meet
  S.push({t:"Meet the song", sc:all(), html:`<p><b>${esc(song.title)}</b>${song.by? " · "+esc(song.by):""}. ${song.bars.length} bars in ${keyN}, ${song.time==="C"?"4/4":song.time==="cut"?"2/2":song.time} time.</p>
   <p>Before playing a note, good readers scan the page in a fixed order: <b>clef → key signature → time signature → tempo → road map (repeats) → the notes</b>. The next steps walk through exactly that for this song, then read it a few bars at a time.</p>
   <p class="hint">Press ▶ to hear the whole song while you look at the page. The highlighted note shows where you are.</p>${song.note? `<p class="hint">About this version: ${esc(song.note)}</p>`:""}`,
   act:[{k:"all", l:"▶ Hear the song", f:()=>scPlay("all",0,last)}]});
  // 2 clef
  S.push({t:"The clef: treble clef with a small 8", sc:all(0,Math.min(1,last)), html:`<p>The curly sign at the start of every line is the <b>treble (G) clef</b>. Its curl wraps around the second line from the bottom: that line is <b>G</b>. From there the lines are <b>E G B D F</b> (bottom to top) and the spaces spell <b>F A C E</b>.</p>
   <p>The little <b>8</b> under the clef means guitar music is written <b>one octave higher than it sounds</b>, so the notes sit on the staff instead of on many ledger lines. When this song shows ${esc(scNoteName(song,A.pitched[0].n))}${A.pitched[0].n.oct}, the guitar actually sounds ${esc(scNoteName(song,A.pitched[0].n))}${A.pitched[0].n.oct-1}.</p>`});
  // 3 key signature
  const order=info.flats? ["B","E","A","D","G","C","F"] : ["F","C","G","D","A","E","B"];
  const changed=order.slice(0,info.sigCount);
  const affected=A.pitched.filter(x=>!x.n.acc && (info.keysig[x.n.letter]||0)!==0);
  const ksHtml= info.sigCount? `<p>Right after the clef there ${info.sigCount===1?"is":"are"} <b>${info.sigCount} ${info.flats?"flat":"sharp"}${info.sigCount>1?"s":""}</b>: ${changed.map(l=>`<b>${l}${info.flats?"♭":"♯"}</b>`).join(", ")}. This is the <b>key signature</b>. It means every ${changed.join(", ")} in the song is played ${info.flats?"a fret lower (flat)":"a fret higher (sharp)"}, in every octave, all the way through, even though no sign is printed next to those notes.</p>
     <p>${affected.length? `In this song that affects <b>${affected.length}</b> note${affected.length===1?"":"s"} (highlighted).` : `This tune happens never to use ${changed.join(" or ")}, but the key signature still names the key.`}</p>`
     : `<p>There are <b>no sharps or flats</b> after the clef, so the key signature is empty: every note is a natural (white-key) note unless a sign is printed right next to it.</p>`;
  S.push({t:"Key signature: which notes are always sharp or flat", sc:all(), hl:new Set(affected.map(x=>x.n.uid)), html: ksHtml+
   `<p>That key signature, plus the way the tune settles, tells you the song is in <b>${keyN}</b>${song.minor? ` (it shares its key signature with ${nname(info.pmaj[0])} major, its relative major)`:""}. For a singer, home (Sa) is <b>${scPcName(song,tonic)}</b> · ${INDIAN_SCALE[tonic]}.</p>`,
   act:[{k:"scale", l:`▶ Hear the ${keyN} scale`, f:()=>scPlayScale("scale")}]});
  // 4 time signature + tempo
  const tsTxt= song.time==="C"? "the <b>C</b> (common time) sign, which means 4/4" : song.time==="cut"? "the <b>₵</b> (cut time) sign, which means 2/2" : `the two numbers <b>${ti.num} over ${ti.den}</b>`;
  const compound=ti.den===8 && ti.num%3===0 && ti.num>=6;
  const countBar=[]; for(let k=1;k<=ti.num;k++) countBar.push(k);
  S.push({t:"Time signature and tempo: how to count", sc:all(0,Math.min(1,last)), html:`<p>After the key signature comes ${tsTxt}. The top number says how many counts are in each bar: <b>${ti.num}</b>. The bottom number says which note gets one count: <b>${ti.den===4?"4 = quarter note":ti.den===8?"8 = eighth note":ti.den===2?"2 = half note":ti.den}</b>.</p>
   <p>So you count every bar as <b>${countBar.join(" ")}</b>${compound? `, felt in ${ti.num/3} big beats of three (<b>${countBar.map((c,i)=>i%3===0?`<u>${c}</u>`:c).join(" ")}</b>)` : ""}. The vertical lines (barlines) separate the bars.</p>
   <p>The tempo for this song is about <b>${song.tempo} quarter notes per minute</b>. Start slower while learning; the Play steps give you 60 % and 80 % buttons.</p>`,
   act:[{k:"cnt", l:"▶ Hear 2 bars of counting", f:()=>scCountIn("cnt")}]});
  // 5 pickup
  if(song.pickup){ const pk=song.pickup/unit; S.push({t:"The pickup bar", sc:all(0,Math.min(1,last)), hl:new Set(song.bars[0].ev.map(n=>n.uid)), html:`<p>The first bar is short: it holds only <b>${scFmt(pk)} count${pk>1?"s":""}</b>. That is a <b>pickup</b> (anacrusis): the tune starts on the last part of a bar, like a run-up, and the first strong beat (count 1) is the first note of bar 2.</p>
   <p>Count the full bar in your head and come in on <b>${scCount(song, A.barQ-song.pickup)}</b>. The final bar is usually shortened by the same amount, so pickup + last bar make one full bar.</p>`}); }
  // 6 note values
  const kinds={}; A.notes.forEach(x=>{ const k=(x.n.r?"r":"n")+x.n.d+x.n.dots+(x.n.trip?"t":""); if(!kinds[k]) kinds[k]={x, c:0}; kinds[k].c++; });
  const rows=Object.values(kinds).sort((a,b)=>nbBeats(b.x.n)-nbBeats(a.x.n)).map(({x,c})=>{ const len=nbBeats(x.n)/unit; return [x.n.r? `${SC_DNAME[x.n.d].replace(" note","")} rest${x.n.dots?" (dotted)":""}` : scDurName(x.n), `${scFmt(len)} count${len===1?"":"s"}`, String(c)]; });
  const dots=A.notes.some(x=>x.n.dots), ties=A.notes.some(x=>x.n.tie), trip=A.notes.some(x=>x.n.trip), rests=A.notes.some(x=>x.n.r);
  S.push({t:"Note values: how long each note lasts", sc:all(), html:`<p>The <b>shape</b> of a note tells you how long to hold it: hollow head = long, filled head = short, each flag or beam halves it again. These are the values in this song (one count = one ${uname}):</p>${scTable(rows,["Symbol","Length","How many"])}
   ${dots? `<p><b>Dots:</b> a dot after a note adds half its value again: a dotted half lasts 3 quarter-note beats; a dotted quarter lasts 1½ and is usually followed by an eighth to make 2.</p>`:""}
   ${ties? `<p><b>Ties:</b> a curved line joining two notes of the same pitch means play the first and keep holding through the second; don't pick again.</p>`:""}
   ${trip? `<p><b>Triplets:</b> a little 3 over three notes squeezes three notes into the time of two.</p>`:""}
   ${rests? `<p><b>Rests</b> are silences of the same lengths: stop the string (rest a finger on it) and keep counting.</p>`:""}`});
  // 7 pitches & range
  const uniq={}; A.pitched.forEach(x=>{ const k=x.n.letter+"-"+x.n.oct+"-"+x.written; if(!uniq[k]) uniq[k]=x; });
  const pl=Object.values(uniq).sort((a,b)=>a.written-b.written);
  const pos=x=>{ const d=dia(x.n.letter,x.n.oct)-DIA_E4; if(d<-1) return `below the staff (${Math.floor((-d)/2)} ledger line${Math.floor(-d/2)>1?"s":""})`; if(d>9) return `above the staff (${Math.floor((d-8)/2)} ledger line${Math.floor((d-8)/2)>1?"s":""})`; if(d===-1) return "space just below the staff"; if(d===9) return "space just above the staff"; return d%2===0? `line ${d/2+1} (from the bottom)` : `space ${(d+1)/2}`; };
  const ledg=A.pitched.filter(x=>{ const d=dia(x.n.letter,x.n.oct)-DIA_E4; return d<-1||d>9; });
  S.push({t:"The notes: where each one sits on the staff", sc:all(), hl:new Set(ledg.map(x=>x.n.uid)), html:`<p>This song uses <b>${pl.length}</b> different pitches, from <b>${esc(scNoteName(song,pl[0].n))}${pl[0].n.oct}</b> up to <b>${esc(scNoteName(song,pl[pl.length-1].n))}${pl[pl.length-1].n.oct}</b> (written). Learn their places and the song is easy to read:</p>
   ${scTable(pl.map(x=>[`<b>${esc(scNoteName(song,x.n))}${x.n.oct}</b>`, pos(x), SAR[mod(x.written-song.key,12)]]),["Note","Where on the staff","Sargam"])}
   ${ledg.length? `<p><b>Ledger lines</b> (highlighted): short extra lines for notes above or below the five lines. Count them like staff lines: C below the staff sits on one ledger line; A above the staff sits on one ledger line.</p>`:"<p>No ledger lines needed: every note is on the five lines or between them.</p>"}`});
  // 8 accidentals outside the key
  const accs=A.pitched.filter(x=>x.n.acc);
  if(accs.length){ S.push({t:"Accidentals: signs inside the music", sc:all(), hl:new Set(accs.map(x=>x.n.uid)), html:`<p>${accs.length} note${accs.length>1?"s have":" has"} a ♯, ♭ or ♮ printed right next to ${accs.length>1?"them":"it"} (highlighted). These are <b>accidentals</b>: they change that note for the rest of <b>that bar only</b>, then the key signature takes over again at the next barline.</p>
   <p>Here: ${[...new Set(accs.map(x=>esc(scNoteName(song,x.n))))].join(", ")}. ♯ = one fret higher, ♭ = one fret lower, ♮ = back to the plain letter.</p>`}); }
  // 9 markings and road map
  const marks=[];
  if(A.notes.some(x=>x.n.chord)) marks.push(`<b>Chord symbols</b> above the staff (like ${esc(A.notes.find(x=>x.n.chord).n.chord)}) tell an accompanist which chord to strum from that point on.`);
  if(A.notes.some(x=>x.n.slurS)) marks.push("<b>Slurs</b> (curves over different notes): play them smoothly, often with hammer-ons or pull-offs.");
  if(A.notes.some(x=>x.n.stacc)) marks.push("<b>Staccato</b> dots above or below a head: short and detached.");
  if(A.notes.some(x=>x.n.accent)) marks.push("<b>Accents</b> (>): pick that note harder.");
  if(A.notes.some(x=>x.n.ferm)) marks.push("<b>Fermata</b> (𝄐): hold the note longer than written, then continue.");
  if(A.notes.some(x=>x.n.dyn)) marks.push("<b>Dynamics</b> (p, mf, f…): how loud. p = soft, f = loud.");
  if(A.notes.some(x=>x.n.lyric)) marks.push("<b>Words under the notes</b>: one syllable per note.");
  const hasRep= song.bars.some(b=>b.end===":|"||b.start==="|:"||b.volta);
  marks.push(`The <b>final barline</b> (thin + thick line) at the end of bar ${song.bars.length} means the song ends there.`);
  S.push({t:"Road map and markings", sc:all(), html:`<p>Before reading note by note, check the route through the music.</p>
   <p>${hasRep? `This song has repeats, so the playing order is: <b>${A.runs.map(r=>r[0]===r[1]?`bar ${r[0]+1}`:`bars ${r[0]+1}–${r[1]+1}`).join(" → ")}</b>. A barline with two dots (𝄇) sends you back to the matching 𝄆 (or the start); 1st and 2nd ending brackets tell you which ending to take each time.` : `There are no repeat signs: read straight through from bar 1 to bar ${song.bars.length}.`}</p>
   ${A.phrases.some(p=>p.same!==null)? `<p>Good news: some passages come back unchanged. ${A.phrases.filter(p=>p.same!==null).map(p=>`${scBarsLbl(p.b0,p.b1)[0].toUpperCase()+scBarsLbl(p.b0,p.b1).slice(1)} = ${scBarsLbl(A.phrases[p.same].b0,A.phrases[p.same].b1)}`).join("; ")}. Spotting repeats like this halves the reading.</p>`:""}
   <ul>${marks.map(m=>`<li>${m}</li>`).join("")}</ul>`});
  // 10 phrase by phrase
  A.phrases.forEach((p,k)=>{
    const list=A.notes.filter(x=>x.b>=p.b0 && x.b<=p.b1);
    const rows=list.map(x=>[String(x.b+1), x.n.r? "rest" : `<b>${esc(scNoteName(song,x.n))}${x.n.oct}</b>`, x.n.r? "–" : SAR[mod(x.written-song.key,12)], x.n.r? SC_DNAME[x.n.d].replace(" note","")+" rest" : scDurName(x.n), scCount(song,x.onset)+(x.n.tie?" (tied →)":"")]);
    const counts=[]; for(let b=p.b0;b<=p.b1;b++){ counts.push(`Bar ${b+1}: ` + A.notes.filter(x=>x.b===b).map(x=>x.n.r? `(${scCount(song,x.onset)})` : scCount(song,x.onset)).join(" ")); }
    S.push({t:`Read ${scBarsLbl(p.b0,p.b1)}`, sc:all(p.b0,p.b1), html: (p.same!==null? `<p><b>Same as ${scBarsLbl(A.phrases[p.same].b0,A.phrases[p.same].b1)}.</b> Read it once more to confirm, then move on.</p>` : "")+
      `<p>Read in three passes: <b>1)</b> say the note names, <b>2)</b> clap and count the rhythm, <b>3)</b> sing or hum the sargam while counting.</p>
      ${scTable(rows,["Bar","Note","Sargam","Value","Count"])}
      <p class="hint">Counting where each note starts: ${counts.map(esc).join(" · ")}. Numbers are the beats; "&amp;" is halfway; "e" and "a" are the quarters in between.</p>`,
      act:[{k:"p"+k, l:"▶ Hear these bars", f:()=>scPlay("p"+k,p.b0,p.b1,{pct:85})},{k:"r"+k, l:"👏 Rhythm only", f:()=>scPlay("r"+k,p.b0,p.b1,{pct:85, rhythm:true})}]});
  });
  // 11 whole song
  S.push({t:"Read the whole song", sc:all(), html:`<p>Now read it top to bottom without stopping: keep counting even if you miss a note. Your eyes should always be a little ahead of the note you are on.</p>
   <ol><li>Scan: clef, key (${keyN}), time (${song.time==="C"?"4/4":song.time==="cut"?"2/2":song.time}), road map.</li><li>Find the hardest bar and read it twice first.</li><li>Count one bar out loud, then read along while the app plays.</li><li>Then read it alone, at your own steady speed.</li></ol>
   <p>When you can read it, switch to <b>🎸 Play it</b> above.</p>`,
   act:[{k:"all", l:"▶ Play and follow", f:()=>scPlay("all",0,last)}]});
  return S;
}
function scPlaySteps(song, A){
  const S=[], last=song.bars.length-1, keyN=scKeyName(song);
  const base=scBase(A.pitched), maxF=Math.max(...A.pitched.map(x=>x.tab? x.tab.f:0));
  const strings=[...new Set(A.pitched.map(x=>x.tab&&x.tab.s))].sort();
  const opens=A.pitched.filter(x=>x.tab && x.tab.f===0).length;
  S.push({t:"Where to play it on the neck", sc:{b0:0,b1:last}, board: scMarks(song,A,A.pitched,false), html:`<p>Every note of the song is shown on the fretboard. The app chose positions that keep your hand in one place as much as possible: frets <b>${opens?"0 (open) and ":""}${base}–${maxF}</b>, on strings <b>${strings.map(s=>["","1 (high e)","2 (B)","3 (G)","4 (D)","5 (A)","6 (low E)"][s]).join(", ")}</b>.</p>
   <p><b>Hand position:</b> put your 1st (index) finger at fret ${base}, then fingers 2, 3 and 4 cover frets ${base+1}, ${base+2} and ${base+3}: one finger per fret. ${maxF-base>3? `The song reaches fret ${maxF}, so you will shift up at times; the phrase steps show where.`:"Everything fits under your four fingers without moving the hand."}</p>
   <p class="hint">The TAB under the staff shows the same thing as numbers: each line is a string (top line = high e), each number a fret.</p>`});
  S.push({t:`Warm up: the ${keyN} scale`, sc:null, board: (()=>{ const tonic=scTonic(song); const steps=song.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]; const pcs=steps.map(s=>mod(tonic+s,12)); const ms=[]; for(let s=1;s<=6;s++) for(let f=Math.max(0,base-1); f<=Math.min(FRETS,base+3); f++){ const pc=mod(OPEN[s]+f,12); if(pcs.includes(pc)) ms.push({s,f,cls: pc===tonic?"root":"note", label: (scaleInfo(song.key,"major").flats?FLAT:SHARP)[pc], pc}); } return ms; })(),
   html:`<p>The melody uses the notes of the <b>${keyN}</b> scale, so playing that scale first in the same hand position trains your fingers for the song. Orange dots are the home note (${scPcName(song,scTonic(song))}, Sa).</p><p>Play it slowly up and down, saying the sargam, one finger per fret.</p>`,
   act:[{k:"scale", l:"▶ Hear the scale", f:()=>scPlayScale("scale")},{k:"ex", l:"Open in Scale explorer", f:()=>{ try{ show("explorer"); }catch(e){} }}]});
  S.push({t:"Rhythm first, then notes", sc:{b0:A.phrases[0].b0,b1:A.phrases[0].b1}, html:`<p>Most mistakes are rhythm mistakes. For each new passage: first <b>tap or strum the rhythm on muted strings</b> while counting aloud, then add the notes.</p><p>Try it now with the first passage: press <b>👏 Rhythm</b>, listen once, then tap along.</p>`,
   act:[{k:"rh", l:"👏 Rhythm of first passage", f:()=>scPlay("rh",A.phrases[0].b0,A.phrases[0].b1,{pct:80,rhythm:true})}]});
  A.phrases.forEach((p,k)=>{
    const list=A.notes.filter(x=>x.b>=p.b0 && x.b<=p.b1), pit=list.filter(x=>!x.n.r);
    const pb=scBase(pit);
    const rows=[]; let c=0; list.forEach(x=>{ if(x.n.r){ rows.push(["–","rest","","",""]); return; } c++; rows.push([String(c), `<b>${esc(scNoteName(song,x.n))}</b>`, String(x.tab?x.tab.s:"?"), String(x.tab?x.tab.f:"?"), x.tab? (x.tab.f===0?"open":String(scFinger(x.tab.f,pb))) : ""]); });
    const tips=[]; let prev=null;
    pit.forEach(x=>{ if(prev){ const iv=Math.abs(x.sound-prev.sound); if(iv>=7) tips.push(`Big jump ${esc(scNoteName(song,prev.n))} → ${esc(scNoteName(song,x.n))} (${iv>12? "more than an octave" : SC_INT[iv]}) in bar ${x.b+1}: look at the target fret before you play it.`);
        if(prev.tab && x.tab && prev.tab.f && x.tab.f && Math.abs(x.tab.f-prev.tab.f)>3) tips.push(`Hand shift in bar ${x.b+1}: fret ${prev.tab.f} → fret ${x.tab.f}. Slide your whole hand on the string you are leaving, lightly.`);
        if(prev.tab && x.tab && Math.abs(x.tab.s-prev.tab.s)>=2) tips.push(`String skip in bar ${x.b+1} (string ${prev.tab.s} → ${x.tab.s}): keep your pick close to the strings.`); }
      prev=x; });
    if(list.some(x=>x.n.d==="s")) tips.push("16th notes: use alternate picking (down-up-down-up) and practice at 60 % first.");
    if(list.some(x=>x.n.dots && x.n.d==="q")) tips.push("Dotted quarter + eighth: count \"1 – & 2\" and play the eighth exactly on \"&\".");
    if(list.some(x=>x.n.tie)) tips.push("Tied note: pick once and keep holding; don't pick the second note.");
    if(list.some(x=>x.n.acc)) tips.push("Accidentals here: the note with ♯/♭/♮ is outside the key; check its fret in the table.");
    const uniqTips=[...new Set(tips)].slice(0,5);
    S.push({t:`Play ${scBarsLbl(p.b0,p.b1)}`, sc:{b0:p.b0,b1:p.b1}, board: scMarks(song,A,list,true),
      html:(p.same!==null? `<p><b>Same notes as ${scBarsLbl(A.phrases[p.same].b0,A.phrases[p.same].b1)}</b>, so you already know this one. Play it once to check, then go on.</p>`:"")+
      `<p>The numbers on the fretboard are the playing order. Play it at <b>60 %</b> until it is clean three times in a row, then 80 %, then full speed.</p>
      ${scTable(rows,["#","Note","String","Fret","Finger"])}
      ${uniqTips.length? `<p><b>Watch out</b></p><ul>${uniqTips.map(t=>`<li>${t}</li>`).join("")}</ul>` : `<p>No tricky spots here: smooth, stepwise movement.</p>`}`,
      act:[{k:"a"+k, l:"▶ 60 %", f:()=>scPlay("a"+k,p.b0,p.b1,{pct:60,loop:true})},{k:"b"+k, l:"▶ 80 %", f:()=>scPlay("b"+k,p.b0,p.b1,{pct:80,loop:true})},{k:"c"+k, l:"▶ 100 %", f:()=>scPlay("c"+k,p.b0,p.b1,{pct:100,loop:true})}], loopNote:true});
  });
  if(A.phrases.length>1) S.push({t:"Join the passages", sc:{b0:0,b1:last}, html:`<p>Now link the passages. The join between two passages is where most players stumble, so practice <b>the last bar of one passage + the first bar of the next</b> a few times.</p><p>Then play the whole song at 70 %, looping. Don't stop for mistakes; keep counting and catch the next bar.</p>`,
    act:[{k:"j70", l:"▶ Whole song 70 % (loop)", f:()=>scPlay("j70",0,last,{pct:70,loop:true})}]});
  const chords=[]; A.notes.forEach(x=>{ if(x.n.chord && chords[chords.length-1]!==x.n.chord) chords.push(x.n.chord); });
  if(chords.length){ const ti=A.ti;
    const uniq=[...new Set(chords)];
    S.push({t:"Accompany it with chords", sc:{b0:0,b1:last}, html:`<p>The chord symbols let you strum along while someone sings (or record the melody and play chords over it). This song uses <b>${uniq.map(esc).join(", ")}</b>.</p>
     <p>Chord order: ${chords.map(esc).join(" → ")}</p>
     <p>A simple strum for ${song.time==="C"?"4/4":song.time}: <b>${ti.num===3&&ti.den===4? "↓ &nbsp;↓ ↑ &nbsp;↓ ↑" : ti.den===8? "↓ ↑ ↑ &nbsp;↓ ↑ ↑" : "↓ &nbsp;↓ ↑ &nbsp;↑ ↓ ↑"}</b>, changing chord exactly where each symbol appears.</p>
     <p class="hint">The Chords tab shows every shape; the Practice tab's Progression builder can loop the chords with a backing.</p>`,
     act:[{k:"ch", l:"Open the Chords tab", f:()=>{ try{ show("chords"); }catch(e){} }}]}); }
  S.push({t:"Tempo ladder: up to full speed", sc:{b0:0,b1:last}, html:`<p>Play the whole song with the app, raising the speed only when the current speed is clean <b>three times in a row</b>:</p>
   <ol><li>70 % — accurate notes, steady count</li><li>85 % — relaxed hand, no pauses at the joins</li><li>100 % (${song.tempo} bpm) — performance speed</li><li>Then without the app, using the Metronome tab.</li></ol>`,
   act:[{k:"t70", l:"▶ 70 %", f:()=>scPlay("t70",0,last,{pct:70,loop:true})},{k:"t85", l:"▶ 85 %", f:()=>scPlay("t85",0,last,{pct:85,loop:true})},{k:"t100", l:"▶ 100 %", f:()=>scPlay("t100",0,last,{pct:100,loop:true})}]});
  S.push({t:"Perform it", sc:{b0:0,b1:last}, html:`<p>Final check, from memory if you can:</p><ul><li>Count one bar in, then start${song.pickup?" on the pickup":""}.</li><li>Keep the beat steady even through mistakes.</li><li>Make the long notes really ring for their full value.</li><li>Shape it: a little softer at the start, stronger at the high point${A.pitched.length? ` (the highest note is ${esc(scNoteName(song,A.pitched.reduce((a,b)=>b.sound>a.sound?b:a).n))})`:""}.</li></ul>
   <p>Then try writing your own song in the Notation tab: everything you save there appears in this tab's list, with the same reading and playing steps.</p>`,
   act:[{k:"perf", l:"▶ Play along once", f:()=>scPlay("perf",0,last)}]});
  return S;
}
function scCountIn(key){ if(sc.play.on){ const same=sc.play.key===key; scStop(); if(same) return; } stopPlayback(); if(!ctx()) return; const song=sc.song, ti=timeInfo(song.time), unitQ=4/ti.den, compound=ti.den===8&&ti.num%3===0&&ti.num>=6, q=60/song.tempo;
  sc.play.on=true; sc.play.key=key; scActionsUI(); let k=0; for(let bar=0;bar<2;bar++) for(let b=0;b<ti.num;b++){ click(0.05+k*unitQ*q, b===0 || (compound && b%3===0 && false)); k++; }
  sc.play.timers.push(setTimeout(()=>scStop(), (0.05+k*unitQ*q)*1000+200)); }

function scFromJSON(r, name, src){
  const keys={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11,Cb:11};
  const bars=(Array.isArray(r.bars)? r.bars : []).slice(0,96).map((b,i)=>{ const ch=Array.isArray(r.chords) && r.chords[i]; return (ch? `[${String(ch).replace(/[\[\]\s]/g,"").slice(0,10)}] ` : "")+String(b); });
  const pk=+r.pickupBeats||0;
  const out=scParse({id:"s"+Date.now().toString(36), title:String(r.title||name).slice(0,80), by:String(r.by||"").slice(0,120), key: keys[String(r.key||"C").trim().replace("♯","#").replace("♭","b")] ?? 0, minor:!!r.minor, time:String(r.time||"4/4"), tempo:Math.max(40,Math.min(200,+r.tempo||90)), pickup:[0,0.25,0.5,0.75,1,1.5,2,3].includes(pk)? pk:0, bars, src, note:String(r.note||"").slice(0,240)});
  if(!out.song.bars.some(b=>b.ev.length)) throw {code:"bad"};
  return out;
}
const SC_FORMAT=`Format of each bar string: tokens separated by spaces. A note token is duration, optional "." for dotted, ":" then pitch, e.g. "q:G4", "q.:A4", "e:B4", "h:C5", "w:D5", "s:E5". Durations: w whole, h half, q quarter, e eighth, s sixteenth. Rest: "q:r" (whole-bar rest: the rest value that fills the bar). Add "~" after a note to tie it to the next note of the same pitch. Prefix "t" for a triplet note, e.g. "te:C5 te:D5 te:E5". Bar markers, also as tokens in that bar's string: "repeat-start" (bar begins with a start-repeat sign), "repeat-end" (bar ends with an end-repeat sign), "ending-1" or "ending-2" (bar is under a 1st or 2nd ending bracket).
Pitch: letter A–G, optional # or b or n (natural), then octave number (middle C = C4). The key signature applies automatically: in G major write F4 for F-sharp; add #, b or n only where the music shows an accidental (and repeat it for later notes in the same bar that it still affects).
"key" is the major key of the key signature (for a minor piece give its relative major, e.g. A minor → "C", and set "minor":true). "time" is one of 4/4, 3/4, 2/4, 6/8, 9/8, 12/8, 3/8, 2/2. "pickupBeats" is the length of a pickup bar in quarter-note beats (0 if none); with a pickup, the first bar string holds only the pickup notes. Every other bar must add up exactly to the time signature (in 6/8 a bar holds 3 quarter-note beats).
"chords" has one chord symbol per bar (the first chord written over that bar, same length as "bars"), or null.`;

/* ---- import a photo or PDF of sheet music ---- */
sc.imgs=[];
function scLoadScript(src){ return new Promise((ok,no)=>{ const t=document.createElement("script"); t.src=src; t.onload=ok; t.onerror=()=>no(new Error("load")); document.head.appendChild(t); }); }
async function scPdfLib(){ if(window.pdfjsLib) return window.pdfjsLib; const base="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/"; await scLoadScript(base+"pdf.min.js"); await scLoadScript(base+"pdf.worker.min.js"); window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+"pdf.worker.min.js"; return window.pdfjsLib; }
function scCanvasBlob(cv){ return new Promise(ok=>cv.toBlob(b=>ok(b),"image/jpeg",0.86)); }
async function scImgFile(f){ const url=URL.createObjectURL(f); try{ const img=await new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=url; });
    const sc0=Math.min(1, 2000/Math.max(img.naturalWidth,img.naturalHeight)); const cv=document.createElement("canvas"); cv.width=Math.round(img.naturalWidth*sc0); cv.height=Math.round(img.naturalHeight*sc0); const g=cv.getContext("2d"); g.fillStyle="#fff"; g.fillRect(0,0,cv.width,cv.height); g.drawImage(img,0,0,cv.width,cv.height); return await scCanvasBlob(cv); } finally { URL.revokeObjectURL(url); } }
async function scPdfFile(f, max){ const lib=await scPdfLib(); const pdf=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()), isEvalSupported:false}).promise; const out=[]; const n=Math.min(pdf.numPages, max);
  for(let p=1;p<=n;p++){ const page=await pdf.getPage(p); const v0=page.getViewport({scale:1}); const v=page.getViewport({scale: 2000/Math.max(v0.width,v0.height)}); const cv=document.createElement("canvas"); cv.width=Math.round(v.width); cv.height=Math.round(v.height); const g=cv.getContext("2d"); g.fillStyle="#fff"; g.fillRect(0,0,cv.width,cv.height); await page.render({canvasContext:g, viewport:v}).promise; out.push(await scCanvasBlob(cv)); }
  return {pages:out, total:pdf.numPages}; }
function scThumbs(){ const box=document.getElementById("scThumbs"); box.innerHTML=""; sc.imgs.forEach((b,i)=>{ const fig=document.createElement("figure"); const im=document.createElement("img"); im.src=b.url; im.alt=`Page ${i+1}`; const rm=document.createElement("button"); rm.type="button"; rm.className="scrm"; rm.textContent="✕"; rm.setAttribute("aria-label",`Remove page ${i+1}`); rm.onclick=()=>{ URL.revokeObjectURL(b.url); sc.imgs.splice(i,1); scThumbs(); }; const cap=document.createElement("figcaption"); cap.textContent=`Page ${i+1}`; fig.append(im,rm,cap); box.appendChild(fig); }); document.getElementById("scRead").disabled=!sc.imgs.length || sc.asking; }
async function scAddFiles(list){
  const msg=document.getElementById("scImpMsg"); const MAX=6;
  for(const f of list){ if(sc.imgs.length>=MAX){ msg.textContent=`Up to ${MAX} pages at a time.`; break; }
    try{
      if(f.type==="application/pdf" || /\.pdf$/i.test(f.name)){ msg.textContent="Opening the PDF…"; const r=await scPdfFile(f, MAX-sc.imgs.length); r.pages.forEach(b=>sc.imgs.push({blob:b, url:URL.createObjectURL(b)})); msg.textContent= r.total>r.pages.length? `Added the first ${r.pages.length} of ${r.total} pages.` : `Added ${r.pages.length} page${r.pages.length>1?"s":""} from the PDF.`; }
      else if(/^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(f.name)){ const b=await scImgFile(f); sc.imgs.push({blob:b, url:URL.createObjectURL(b)}); msg.textContent=""; }
      else msg.textContent=`"${f.name}" isn't an image or PDF.`;
    } catch(e){ msg.textContent= (f.type==="application/pdf"||/\.pdf$/i.test(f.name))? "Couldn't open that PDF here. Try a screenshot or photo of the page instead." : `Couldn't open "${f.name}". If it's a HEIC photo, try a screenshot or a JPEG.`; }
  }
  scThumbs();
}
async function scReadSheet(){
  if(!sc.sample || !sc.imgs.length || sc.asking) return;
  const msg=document.getElementById("scImpMsg"), btn=document.getElementById("scRead");
  sc.asking=true; btn.disabled=true; msg.textContent=`Reading ${sc.imgs.length} page${sc.imgs.length>1?"s":""} of music… this can take a minute or two.`;
  const title=(document.getElementById("scImpTitle").value||"").trim();
  const prompt=`These images are pages of sheet music that a guitar student photographed or scanned from their own copy. Transcribe the music into JSON so a practice app can display and play it.

What to transcribe: the main melody only, as one line.
- If there is a single staff, use it. In guitar music with both standard notation and TAB, read the standard notation; if there is only TAB, convert the fret numbers to pitches (standard tuning E A D G B E).
- For piano or vocal scores, take the melody: the vocal line if there is one, otherwise the top note of the right hand.
- Ignore lyrics, fingering and dynamics. Keep repeat signs and 1st/2nd endings with the markers below. Do not write out repeats.
- Use the guitar's written register: keep pitches as printed in treble clef (with or without the small 8). If the melody is in bass clef or very high, move it by whole octaves so it sits mostly between C4 and A5.
- Pages are in order; continue across them. At most 96 bars.
- Write exactly what is printed; do not complete or correct it from memory. Where a bar is hard to read, give your best reading and list its number in "unclear".
- If the images don't show readable sheet music, return {"ok":false,"reason":"unreadable"}.

Return only JSON, no other text:
{"ok":true,"title":"title printed on the page, or empty","by":"composer printed on the page, or empty","key":"G","minor":false,"time":"4/4","tempo":96,"pickupBeats":0,"bars":["q:G4 q:G4 h:A4", "..."],"chords":["G","C", "..."],"unclear":[5,12],"note":"one sentence: what was transcribed (e.g. vocal line, right hand) and anything skipped"}
"tempo" is the printed metronome mark in quarter notes per minute, or a sensible tempo for the style if none is printed.

${SC_FORMAT}`;
  try{
    const r=await sc.sample.json(prompt, {images: sc.imgs.map(x=>x.blob), modelTier:"complex"});
    if(!r || typeof r!=="object") throw {code:"bad"};
    if(!r.ok){ msg.textContent="Claude couldn't find readable sheet music in those pages. Try a sharper, straight-on photo with the whole staff in view, in good light."; return; }
    if(title) r.title=title;
    const {song,problems}=scFromJSON(r, title||"Imported sheet music", "scan");
    const unclear=(Array.isArray(r.unclear)? r.unclear : []).map(Number).filter(n=>n>=1 && n<=song.bars.length).slice(0,12);
    sc.song=song; sc.saved=false; sc.step=0; scBuild(); scRender();
    msg.textContent=""; document.getElementById("scAskMsg").textContent=`Read ${song.bars.length} bars. Check them against your page${unclear.length? `, especially bar${unclear.length>1?"s":""} ${unclear.join(", ")} (hard to read)`:""}${problems.length? `; these bars don't add up: ${problems.slice(0,4).join("; ")}`:""}. Save it, then fix anything in the Notation tab.`;
    document.getElementById("scImp").open=false;
    try{ document.getElementById("scSong").scrollIntoView({block:"start", behavior:"smooth"}); }catch(e){}
  } catch(e){
    if(e && e.code==="not_granted"){ msg.textContent="Reading sheet music wasn't allowed, so it's turned off."; sc.sample=null; scImpUI(); }
    else if(e && e.code==="rate_limited") msg.textContent="Too many requests just now. Wait a minute and try again.";
    else msg.textContent="Couldn't read the music this time. Try again, or try fewer pages at once.";
  } finally { sc.asking=false; scThumbs(); }
}
function scImpUI(){ const ok=!!(sc.sample && sc.canImg); document.getElementById("scImp").hidden=!ok; document.getElementById("scImpOff").hidden=ok; }

/* ---- UI ---- */
function scAll(){ return {lib:SC_LIB, mine: nbSongs()}; }
function scOpen(id, src){
  scStop(); let song;
  if(src==="lib"){ const d=SC_LIB.find(x=>x.id===id); if(!d) return; song=scParse(Object.assign({},d,{id:"lib-"+d.id, src:"lib"})).song; }
  else { const s=nbSongs().find(x=>x.id===id); if(!s) return; song=JSON.parse(JSON.stringify(s)); song.src="mine"; }
  sc.song=song; sc.saved= src!=="lib"; sc.step=0; sc.browse=false; const qi=document.getElementById("scQ"); if(qi) qi.value=""; scList(); store.set("scLast",{id,src}); scBuild(); scRender();
  try{ document.getElementById("scSong").scrollIntoView({block:"start", behavior:"smooth"}); }catch(e){}
}
function scBuild(){ const song=sc.song; if(!song) return; sc.A=scAnalyze(song); sc.steps= sc.mode==="read"? scReadSteps(song,sc.A) : scPlaySteps(song,sc.A); sc.step=Math.min(sc.step, sc.steps.length-1); }
function scList(){
  const q=(document.getElementById("scQ").value||"").trim().toLowerCase();
  const box=document.getElementById("scResults"); box.innerHTML="";
  const m=t=>!q || t.toLowerCase().includes(q) || q.split(/\s+/).every(w=>t.toLowerCase().includes(w));
  const mk=(title,sub,on)=>{ const b=document.createElement("button"); b.type="button"; b.className="scitem"; const t=document.createElement("span"); t.className="sct"; t.textContent=title; const s=document.createElement("span"); s.className="scs"; s.textContent=sub; b.append(t,s); b.onclick=on; return b; };
  const lib=SC_LIB.filter(d=>m(d.title+" "+d.by)), mine=nbSongs().filter(s=>m(s.title));
  if(mine.length){ const h=document.createElement("div"); h.className="lbl"; h.textContent="My songs"; box.appendChild(h); const g=document.createElement("div"); g.className="scgrid"; mine.forEach(s=>g.appendChild(mk(s.title, `${s.bars.length} bars · saved`, ()=>scOpen(s.id,"mine")))); box.appendChild(g); }
  if(lib.length){ const h=document.createElement("div"); h.className="lbl"; h.textContent="Song library (public domain)"; box.appendChild(h); const g=document.createElement("div"); g.className="scgrid"; lib.forEach(d=>g.appendChild(mk(d.title, `${d.by} · ${"●".repeat(d.level)}${"○".repeat(3-d.level)}`, ()=>scOpen(d.id,"lib")))); box.appendChild(g); }
  const collapsed= sc.song && !q && !sc.browse; box.hidden=collapsed; const bb=document.getElementById("scBrowse"); bb.hidden=!sc.song || !!q; bb.textContent= collapsed? "📚 Show all songs" : "Hide the list";
  const ask=document.getElementById("scAsk"); const can= !!sc.sample && q.length>=3;
  ask.hidden=!can; if(can) ask.textContent=`✨ Write “${document.getElementById("scQ").value.trim()}” with Claude`;
  const msg=document.getElementById("scAskMsg");
  if(!lib.length && !mine.length && q) msg.textContent = sc.sample? "Not in your list yet. Press the ✨ button to have Claude write it out (public-domain songs only)." : "Not in the library. Song lookup works in the online version of the Lab; here you can write the song yourself in the Notation tab.";
  else if(!sc.asking) msg.textContent="";
}
async function scAsk(){
  const name=(document.getElementById("scQ").value||"").trim(); if(!name || !sc.sample || sc.asking) return;
  const msg=document.getElementById("scAskMsg"), ask=document.getElementById("scAsk");
  sc.asking=true; ask.disabled=true; msg.textContent=`Asking Claude to write out “${name}”… this can take up to a minute.`;
  const prompt=`You write melodies for a guitar-learning app that shows sheet music. The user typed this song name: ${JSON.stringify(name)}

Rules:
1. Only write out a melody that is in the public domain: traditional and folk songs, nursery rhymes, old hymns and carols, national songs whose music is long out of copyright, and classical pieces by composers who died more than 70 years ago. Film songs (including every Bollywood song), pop songs, and anything that may still be under copyright must NOT be written out. For those return {"ok":false,"reason":"copyright","title":"<the song you think they mean>"}.
2. If you are not confident you know the melody accurately, return {"ok":false,"reason":"unsure","title":"..."} instead of guessing.
3. If several public-domain songs match, choose the best known and say which in "note".
4. Write only the main melody, at most 32 bars (a verse and/or chorus). No lyrics.

Return only JSON, no other text:
{"ok":true,"title":"...","by":"composer or Traditional, with origin and date","key":"G","minor":false,"time":"4/4","tempo":96,"pickupBeats":0,"bars":["q:G4 q:G4 h:A4", "..."],"chords":["G","C", "..."],"note":"one sentence on this version"}

Format of each bar string: tokens separated by spaces. A token is duration, optional "." for dotted, ":" then pitch, e.g. "q:G4", "q.:A4", "e:B4", "h:C5", "w:D5", "s:E5". Durations: w whole, h half, q quarter, e eighth, s sixteenth. Rest: "q:r". Add "~" after a note to tie it to the next note of the same pitch. Prefix "t" for a triplet note, e.g. "te:C5 te:D5 te:E5".
Pitch: letter A–G, optional # or b or n (natural), then octave number. Write it as guitar sheet music is written: one octave above the sounding pitch, keeping the melody mostly between C4 and A5.
"key" is the major key of the key signature (for a minor song give its relative major, e.g. A minor → "C", and set "minor":true). The key signature applies automatically: in G major write F4 for F-sharp; add #, b or n only for notes outside the key signature.
"time" is one of 4/4, 3/4, 2/4, 6/8, 9/8, 12/8, 3/8, 2/2. "pickupBeats" is the length of a pickup bar in quarter-note beats (0 if none); with a pickup, the first bar string holds only the pickup notes. Every other bar must add up exactly to the time signature (in 6/8 a bar holds 3 quarter-note beats).
"chords" has one chord symbol per bar (same length as "bars"), or null.`;
  try{
    const r=await sc.sample.json(prompt, {modelTier:"complex"});
    if(!r || typeof r!=="object") throw {code:"bad"};
    if(!r.ok){ msg.textContent = r.reason==="copyright"? `“${r.title||name}” is still under copyright, so the app can't write out its melody. You can write it yourself by ear in the Notation tab (sargam lyrics help), and it will then appear here with the same reading and playing steps.` : `Claude isn't confident it knows the melody of “${r.title||name}” accurately, so it didn't guess. Try another name or spelling.`; return; }
    const {song,problems}=scFromJSON(r, name, "claude");
    sc.song=song; sc.saved=false; sc.step=0; document.getElementById("scQ").value=""; scBuild(); scRender();
    msg.textContent = `Written by Claude from memory${problems.length? ` (check ${problems.slice(0,3).join("; ")})`:""}. Listen and compare with the tune you know; fix anything in the Notation tab after saving.`;
    try{ document.getElementById("scSong").scrollIntoView({block:"start", behavior:"smooth"}); }catch(e){}
  } catch(e){
    if(e && e.code==="not_granted"){ sc.sample=null; msg.textContent="Song lookup wasn't allowed, so it's turned off. You can still use the library or write songs in the Notation tab."; }
    else if(e && e.code==="rate_limited") msg.textContent="Too many requests just now. Wait a minute and try again.";
    else msg.textContent="Couldn't get that song this time. Try again, or try a different spelling.";
  } finally { sc.asking=false; ask.disabled=false; scList(); }
}
function scSave(){ const s=sc.song; if(!s || sc.saved) return; const copy=JSON.parse(JSON.stringify(s)); copy.id="s"+Date.now().toString(36); delete copy.src; copy.updated=Date.now(); const l=nbSongs(); l.unshift(copy); store.set("nbSongs",l); sc.song.id=copy.id; sc.song.src="mine"; sc.saved=true; nb.song=null; store.set("scLast",{id:copy.id,src:"mine"}); scRender(); scList(); }
function scToNotation(){ if(!sc.saved) scSave(); scStop(); store.set("nbCur", sc.song.id); nb.song=null; if(window.App&&App.screens&&App.screens.score) App.go("score", sc.song.id); else show("notation"); }
function scActionsUI(){
  const st=sc.steps[sc.step]; const box=document.getElementById("scActs"); if(!box) return; box.innerHTML="";
  (st && st.act || []).forEach(a=>{ const b=document.createElement("button"); b.type="button"; const on=sc.play.on && sc.play.key===a.k; b.className= on? "btn" : "btn ghost"; b.textContent= on? "■ Stop" : a.l; b.onclick=a.f; box.appendChild(b); });
  const pa=document.getElementById("scPlayAll"); if(pa) pa.textContent = sc.play.on && sc.play.key==="all"? "■ Stop" : "▶ Play song";
}
function scRender(){
  const song=sc.song, wrap=document.getElementById("scSong"); wrap.hidden=!song; if(!song) return;
  document.getElementById("scTitle").textContent=song.title;
  const A=sc.A; document.getElementById("scMeta").textContent=`${song.by? song.by+" · " : ""}${scKeyName(song)} (Sa ${INDIAN_SCALE[scTonic(song)]}) · ${song.time==="C"?"4/4":song.time==="cut"?"2/2":song.time} · ${song.tempo} bpm · ${song.bars.length} bars${song.src==="claude"? " · written by Claude" : song.src==="scan"? " · read from your sheet music" : ""}`;
  const sv=document.getElementById("scSave"); sv.textContent= sc.saved? "✓ In My songs" : "💾 Save to My songs"; sv.disabled=sc.saved;
  document.querySelectorAll("#scModes button").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.m===sc.mode)));
  const st=sc.steps[sc.step];
  document.getElementById("scStepNo").textContent=`Step ${sc.step+1} of ${sc.steps.length}`;
  const dots=document.getElementById("scDots"); dots.innerHTML=""; sc.steps.forEach((s,i)=>{ const d=document.createElement("button"); d.type="button"; d.className="scdot"; d.title=s.t; d.setAttribute("aria-label",`Step ${i+1}: ${s.t}`); if(i===sc.step) d.setAttribute("aria-current","step"); if(i<sc.step) d.classList.add("done"); d.onclick=()=>{ scStop(); sc.step=i; scRender(); }; dots.appendChild(d); });
  document.getElementById("scStepTitle").textContent=st.t;
  document.getElementById("scBody").innerHTML=st.html;
  scActionsUI();
  const scb=document.getElementById("scScore"); if(st.sc){ scb.hidden=false; scScore(scb, song, A, st.sc.b0, st.sc.b1, st.hl); } else { scb.hidden=true; scb.innerHTML=""; sc.uidG={}; }
  const bw=document.getElementById("scBoardWrap"); if(st.board){ bw.hidden=false; const svg=document.getElementById("scBoard"); if(!svg._marks) buildBoard(svg,(s,f)=>{ ctx(); play(OPEN[s]+f,0,0.5); }); drawMarks(svg, st.board); } else bw.hidden=true;
  document.getElementById("scPrev").disabled= sc.step===0;
  const nx=document.getElementById("scNext"); nx.textContent= sc.step===sc.steps.length-1? (sc.mode==="read"? "Next: 🎸 Play it ▶" : "Done ✓") : "Next ▶";
  store.set("scStep",{id:song.id, mode:sc.mode, step:sc.step});
}
function scGo(d){ scStop(); const last=sc.steps.length-1;
  if(d>0 && sc.step===last){ if(sc.mode==="read"){ sc.mode="play"; store.set("scMode","play"); sc.step=0; scBuild(); } }
  else sc.step=Math.max(0,Math.min(last, sc.step+d));
  scRender(); try{ document.getElementById("scStepTitle").scrollIntoView({block:"nearest", behavior:"smooth"}); }catch(e){} }
function scEnter(){
  scList();
  if(!sc.song){ const l=store.get("scLast",null); if(l) scOpen(l.id,l.src); if(sc.song){ const st=store.get("scStep",null); if(st && st.id===sc.song.id){ sc.mode=st.mode; sc.step=st.step; scBuild(); scRender(); } } }
  else { scBuild(); scRender(); }
}
function scBind(){
  const q=document.getElementById("scQ"); q.oninput=()=>scList(); q.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); const first=document.querySelector("#scResults .scitem"); if(first && q.value.trim()) first.click(); else if(sc.sample) scAsk(); } };
  document.getElementById("scAsk").onclick=scAsk;
  document.getElementById("scBrowse").onclick=()=>{ sc.browse=!sc.browse; scList(); };
  const fi=document.getElementById("scFile"); fi.onchange=async()=>{ const l=[...fi.files]; fi.value=""; await scAddFiles(l); };
  const dz=document.getElementById("scDrop"); dz.addEventListener("dragover",e=>{ e.preventDefault(); dz.classList.add("over"); }); dz.addEventListener("dragleave",()=>dz.classList.remove("over")); dz.addEventListener("drop",e=>{ e.preventDefault(); dz.classList.remove("over"); scAddFiles([...e.dataTransfer.files]); });
  document.getElementById("scRead").onclick=scReadSheet;
  document.getElementById("scSave").onclick=scSave;
  document.getElementById("scOpenNb").onclick=scToNotation;
  document.getElementById("scPlayAll").onclick=()=>scPlay("all",0,sc.song.bars.length-1);
  document.querySelectorAll("#scModes button").forEach(b=>b.onclick=()=>{ if(sc.mode===b.dataset.m) return; scStop(); sc.mode=b.dataset.m; store.set("scMode",sc.mode); sc.step=0; scBuild(); scRender(); });
  document.getElementById("scPrev").onclick=()=>scGo(-1); document.getElementById("scNext").onclick=()=>scGo(1);
  let rt; window.addEventListener("resize",()=>{ clearTimeout(rt); rt=setTimeout(()=>{ if(!document.getElementById("view-songs").hidden && sc.song){ const st=sc.steps[sc.step]; if(st && st.sc) scScore(document.getElementById("scScore"), sc.song, sc.A, st.sc.b0, st.sc.b1, st.hl); } },200); });
  // Claude lookup is only available in the online Lab
  try{ if(window.claude && typeof window.claude.use==="function") window.claude.use("sample").then(async s=>{ sc.sample=s||null; try{ const lim= s && s.limits? await s.limits() : null; sc.canImg=!!(lim && lim.images); }catch(e){ sc.canImg=false; } scImpUI(); if(!document.getElementById("view-songs").hidden) scList(); }).catch(()=>{}); }catch(e){}
}

scBind();
/* ---------- tabs ---------- */
function legacyInit(view){
  if(view==="drills" && dr.mode==="staff" && dr.qsrc==="explorer"){ dr.quiz=null; setTimeout(newQ,0); }
  if(view==="chords") renderChordTab();
  if(view==="today") renderToday();
  if(view==="practice") prRender();
  if(view==="metro") renderMet();
  if(view==="notation") nbOpen(); else if(typeof nbStop==="function" && nb.play.on) nbStop();
  if(view==="songs") setTimeout(scEnter,0); else if(typeof scStop==="function" && sc.play.on) scStop();
  if(view==="guide") buildGuide(); else if(typeof stopRgrid==="function") stopRgrid();
  setTimeout(()=>{ if(typeof metRunUI==="function") metRunUI(); },0);
}
function show(view){ if(window.App && App.openLegacy) App.openLegacy(view); else legacyInit(view); }
showPanel(ex.ptab); renderEx(); renderCircle(); renderChordTab(); renderDrillCtl(); newQ();
document.getElementById("sBest").textContent=dr.best;
