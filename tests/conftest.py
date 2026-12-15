"""Import pure registry modules without importing Home Assistant."""
import sys
import types
from pathlib import Path

package = types.ModuleType('custom_components.personal_registry')
package.__path__ = [str(Path(__file__).resolve().parents[1] / 'custom_components' / 'personal_registry')]
sys.modules['custom_components.personal_registry'] = package
