// 학습용 CPU 모형. 메모리 한 칸에 정수 하나가 들어간다고 가정한다.
const memory = [7, 5, 0];
const registers = { A: 0, B: 0 };
const program = [
  ['LOAD', 'A', 0],
  ['LOAD', 'B', 1],
  ['ADD', 'A', 'B'],
  ['STORE', 'A', 2],
];

function execute([op, reg, arg]) {
  switch (op) {
    case 'LOAD': registers[reg] = memory[arg]; break;
    case 'ADD': registers[reg] += registers[arg]; break;
    case 'STORE': memory[arg] = registers[reg]; break;
    default: throw new Error('알 수 없는 명령어 ' + op);
  }
}

function trace(step) {
  console.log(step.padEnd(12), 'A =', registers.A, ' B =', registers.B, ' RAM =', memory);
}

trace('START');
for (let pc = 0; pc < program.length; pc++) {
  const instruction = program[pc];
  execute(instruction);
  trace(instruction.join(' '));
}
