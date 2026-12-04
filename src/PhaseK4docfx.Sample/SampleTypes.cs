namespace PhaseK4docfx.Sample
{
    /// <summary>
    /// Delegate invoked when a calculation completes.
    /// </summary>
    /// <param name="result">The computed numeric result.</param>
    public delegate void OperationCallback(double result);

    /// <summary>
    /// Specifies how numeric outputs are rounded.
    /// </summary>
    public enum RoundingMode
    {
        /// <summary>Round toward the nearest even number.</summary>
        ToEven = 0,
        /// <summary>Round away from zero.</summary>
        AwayFromZero = 1
    }

    /// <summary>
    /// Provides basic arithmetic operations for sample documentation output.
    /// </summary>
    public class Calculator
    {
        /// <summary>
        /// Gets or sets the default rounding mode used by the calculator.
        /// </summary>
        public RoundingMode Mode { get; set; } = RoundingMode.ToEven;

        /// <summary>
        /// Adds two floating-point values together.
        /// </summary>
        /// <param name="a">The first addend.</param>
        /// <param name="b">The second addend.</param>
        /// <returns>The sum of <paramref name="a"/> and <paramref name="b"/>.</returns>
        public double Add(double a, double b) => a + b;
    }

    /// <summary>
    /// Utility helpers for formatting identifier strings.
    /// </summary>
    public static class StringFormatter
    {
        /// <summary>
        /// Normalizes whitespace and trims surrounding spaces.
        /// </summary>
        public static string Normalize(string input) => input.Trim();
    }
}

namespace PhaseK4docfx.Sample.Geometry
{
    /// <summary>
    /// Identifies a primary Cartesian axis.
    /// </summary>
    public enum Axis
    {
        /// <summary>Horizontal X axis.</summary>
        X = 0,
        /// <summary>Vertical Y axis.</summary>
        Y = 1
    }

    /// <summary>
    /// Represents a closed 2D geometric shape.
    /// </summary>
    public interface IShape
    {
        /// <summary>Computes the area of the shape.</summary>
        double Area();
    }

    /// <summary>
    /// Represents an immutable point in 2D space.
    /// </summary>
    public readonly struct Point2D
    {
        /// <summary>Gets the X coordinate.</summary>
        public double X { get; }

        /// <summary>Gets the Y coordinate.</summary>
        public double Y { get; }

        /// <summary>Initializes a new <see cref="Point2D"/>.</summary>
        public Point2D(double x, double y)
        {
            X = x;
            Y = y;
        }
    }

    /// <summary>
    /// Axis-aligned rectangle implementing <see cref="IShape"/>.
    /// </summary>
    public class Rectangle : IShape
    {
        /// <summary>Gets the width of the rectangle.</summary>
        public double Width { get; init; }

        /// <summary>Gets the height of the rectangle.</summary>
        public double Height { get; init; }

        /// <inheritdoc />
        public double Area() => Width * Height;
    }
}

namespace PhaseK4docfx.Sample.VeryLong.NestedNamespace.ForLayoutVerification
{
    /// <summary>
    /// Contract for rectangular mosaic tile descriptors.
    /// </summary>
    public interface IMosaicTile
    {
        /// <summary>Gets the tile width in grid units.</summary>
        int Columns { get; }
    }

    /// <summary>
    /// Represents a single grid cell within a geometric mosaic layout.
    /// </summary>
    public readonly struct GridCell : IMosaicTile
    {
        /// <inheritdoc />
        public int Columns { get; init; }

        /// <summary>Gets the tile height in grid units.</summary>
        public int Rows { get; init; }
    }

    /// <summary>
    /// Helper class demonstrating deep namespace handling in the reworked API explorer.
    /// </summary>
    public class LayoutStressTester
    {
        /// <summary>Creates a unit mosaic grid cell.</summary>
        public GridCell CreateUnitCell() => new() { Columns = 1, Rows = 1 };
    }
}
