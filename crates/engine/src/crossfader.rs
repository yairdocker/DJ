//! Crossfader: blends deck A and deck B.

/// How loud each deck is for one crossfader position. Both values are in `0.0..=1.0`.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Gains {
    pub a: f32,
    pub b: f32,
}

/// Equal-power curve: perceived loudness stays constant across the fade.
///
/// `position` runs from `0.0` (only deck A) to `1.0` (only deck B). Values
/// outside that range are clamped; a NaN position is treated as the centre.
#[must_use]
pub fn equal_power(position: f32) -> Gains {
    let position = if position.is_nan() {
        0.5
    } else {
        position.clamp(0.0, 1.0)
    };
    let angle = position * core::f32::consts::FRAC_PI_2;
    Gains {
        a: libm::cosf(angle).clamp(0.0, 1.0),
        b: libm::sinf(angle).clamp(0.0, 1.0),
    }
}

/// Writes the blend of `a` and `b` into `out`, sample by sample.
///
/// Processes as many samples as the shortest of the three slices.
pub fn mix_into(out: &mut [f32], a: &[f32], b: &[f32], gains: Gains) {
    for ((out, a), b) in out.iter_mut().zip(a).zip(b) {
        *out = a * gains.a + b * gains.b;
    }
}
