/* //Subject
const { Subject } = require("rxjs");

const sub = new Subject();

sub.next(1);
sub.next(2);

sub.subscribe({
  next: (v) => console.log(`Observer: ${v}`),
});

sub.next(3);
sub.next(4);
sub.next(5);

// Logs:
// Observer: 3
// Observer: 4
// Observer: 5
 */

//__________________________________________________________________________________________________
// Behaviour Subject
/* const { BehaviorSubjectSubject, BehaviorSubject } = require("rxjs");

const bSub = new BehaviorSubject();

bSub.next(1);
bSub.next(2);

bSub.subscribe({
  next: (v) => console.log(`Observer: ${v}`),
});

bSub.next(3);
bSub.next(4);
bSub.next(5);

// Logs:
// Observer: 3
// Observer: 4
// Observer: 5
 */

//__________________________________________________________________________________________________
// Behaviour Subject
const { BehaviorSubject } = require("rxjs");

const bSub = new BehaviorSubject();

bSub.next(1);
bSub.next(2);

bSub.subscribe({
  next: (v) => console.log(`Observer: ${v}`),
});

bSub.next(3);
bSub.next(4);
bSub.next(5);

// Logs:
// Observer: 3
// Observer: 4
// Observer: 5
