/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * A simple 2-qubit quantum simulator for demonstration purposes.
 * Represents states as complex vectors of size 4.
 */
export class QuantumSimulator {
  // State vector: [|00>, |01>, |10>, |11>]
  private state: [number, number, number, number];

  constructor() {
    this.state = [1, 0, 0, 0];
  }

  /**
   * Applies a Hadamard gate to the specified qubit (0 or 1).
   */
  applyH(qubit: 0 | 1) {
    const invSqrt2 = 1 / Math.sqrt(2);
    const newState: [number, number, number, number] = [0, 0, 0, 0];

    if (qubit === 0) {
      // H on qubit 0: (H ⊗ I)
      // |00> -> 1/√2(|00> + |10>)
      // |01> -> 1/√2(|01> + |11>)
      // |10> -> 1/√2(|00> - |10>)
      // |11> -> 1/√2(|01> - |11>)
      newState[0] = invSqrt2 * (this.state[0] + this.state[2]);
      newState[1] = invSqrt2 * (this.state[1] + this.state[3]);
      newState[2] = invSqrt2 * (this.state[0] - this.state[2]);
      newState[3] = invSqrt2 * (this.state[1] - this.state[3]);
    } else {
      // H on qubit 1: (I ⊗ H)
      // |00> -> 1/√2(|00> + |01>)
      // |01> -> 1/√2(|00> - |01>)
      // |10> -> 1/√2(|10> + |11>)
      // |11> -> 1/√2(|10> - |11>)
      newState[0] = invSqrt2 * (this.state[0] + this.state[1]);
      newState[1] = invSqrt2 * (this.state[0] - this.state[1]);
      newState[2] = invSqrt2 * (this.state[2] + this.state[3]);
      newState[3] = invSqrt2 * (this.state[2] - this.state[3]);
    }
    this.state = newState;
  }

  /**
   * Applies a CNOT gate with control qubit 0 and target qubit 1.
   */
  applyCNOT() {
    const newState: [number, number, number, number] = [...this.state];
    // CNOT (0->1): if qubit 0 is 1, flip qubit 1
    // |00> -> |00>
    // |01> -> |01>
    // |10> -> |11>
    // |11> -> |10>
    const temp = newState[2];
    newState[2] = newState[2]; // No change to |10> amplitude index 2 is |10>
    // Wait, let's re-check the indices:
    // 0: |00>
    // 1: |01>
    // 2: |10>
    // 3: |11>
    // CNOT: swaps |10> and |11>
    newState[2] = this.state[3];
    newState[3] = this.state[2];
    this.state = newState;
  }

  /**
   * Returns the probabilities of each state.
   */
  getProbabilities() {
    return this.state.map(amplitude => Math.pow(amplitude, 2));
  }

  /**
   * Returns the current state vector.
   */
  getState() {
    return [...this.state];
  }

  reset() {
    this.state = [1, 0, 0, 0];
  }
}
