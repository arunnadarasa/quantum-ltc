"""
models/zx_test_computing_mcmr_guppy.py
======================================
Quantinuum Guppy 1.0 -> HUGR Native Dynamic Mid-Circuit Feed-Forward Program
Implementing Section 2.4 (`Quantum Test Computing`, pp. 57-60) & Section 3.1
(`Classical Phone-Wire Correction`, p. 67) of Coecke & Gogioso, *Quantum Theory
in Pictures* (2021; *Quantum in Pictures*, Quantinuum Publishing, ISBN 978-1739214715).

Demonstrates on a 2-qubit `(pathway_q, test_anc)` circuit (`0` physical QPU shots):
  1. `zx_test_computing_mcmr_sure_box`: Green copy `cx(q, anc)` + phase test
     `rz(anc, alpha); h(anc); m = measure(anc)` + dynamic single-wire feed-forward
     `if m: z(q)` (`180 deg` green spider correction), realizing an exact `100%`
     deterministic `Sure-Box` `RZ(alpha)` clinical state transition!
  2. `zx_test_computing_postselected_maybe_box`: Identical gadget WITHOUT the
     classical `if m: z(q)` phone wire — requiring `m == 0` post-selection (`50%`
     shot attrition, Ch. 3 `Maybe-Box`).
"""

from __future__ import annotations

from guppylang import guppy
from guppylang.std.angles import angle
from guppylang.std.builtins import result
from guppylang.std.quantum import cx, h, measure, qubit, rz, z


@guppy
def zx_test_computing_mcmr_sure_box() -> None:
    """
    Ch. 2.4 + Ch. 3.1 Deterministic `Sure-Box` Quantum Test Computing Gadget (`100%` retention):
    Prepares `|+>` on `q`, injects continuous phase `alpha = 0.37 * pi` via ancilla test +
    classical `if m: z(q)` correction, and verifies coherent X-basis interference via `h(q)`.
    """
    q = qubit()
    anc = qubit()

    # Prepare coherent clinical pathway superposition `|+>`
    h(q)

    # Sec. 2.4: Green copy spider `Z_1^2(0)` via CNOT(q -> anc) + phase-test `<0| +/- exp(i*alpha)<1|`
    cx(q, anc)
    rz(anc, angle(0.37))
    h(anc)
    m = measure(anc)

    # Sec. 3.1 Classical single-wire phone correction (`180 deg` Z spider independent of alpha!)
    if m:
        z(q)

    # Read out in X-basis (`P(out == 0) = cos^2(0.37 * pi / 2)` deterministically across ALL shots!)
    h(q)
    out = measure(q)
    result("anc_m", m)
    result("q_out", out)


@guppy
def zx_test_computing_postselected_maybe_box() -> None:
    """
    Ch. 1.4 / Ch. 2.4 Post-Selected `Maybe-Box` Twin (no classical `if m: z(q)` phone wire):
    Only `anc_m == 0` shots (`50%` acceptance) realize `+alpha`; `anc_m == 1` realizes `-alpha`
    or `alpha + pi`, erasing interference if un-postselected!
    """
    q = qubit()
    anc = qubit()

    h(q)
    cx(q, anc)
    rz(anc, angle(0.37))
    h(anc)
    m = measure(anc)

    h(q)
    out = measure(q)
    result("anc_m", m)
    result("q_out", out)


def compile_zx_test_computing_hugr_packages() -> dict[str, int]:
    """Compiles both Guppy 1.0 functions to Quantinuum HUGR packages and returns serialized sizes."""
    pkg_sure = zx_test_computing_mcmr_sure_box.compile()
    pkg_maybe = zx_test_computing_postselected_maybe_box.compile()
    b_sure = pkg_sure.to_bytes() if hasattr(pkg_sure, "to_bytes") else str(pkg_sure).encode("utf-8")
    b_maybe = pkg_maybe.to_bytes() if hasattr(pkg_maybe, "to_bytes") else str(pkg_maybe).encode("utf-8")
    return {
        "sure_box_hugr_bytes": len(b_sure),
        "maybe_box_hugr_bytes": len(b_maybe),
    }


if __name__ == "__main__":
    sizes = compile_zx_test_computing_hugr_packages()
    print(f"[Guppy 1.0 -> HUGR] Compiled ZX Test Computing packages cleanly: {sizes}")
