import PropTypes from 'prop-types';

const SelectorItemPropType = PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    name: PropTypes.string.isRequired,
});

const SelectorItemsPropType = PropTypes.arrayOf(SelectorItemPropType);

export { SelectorItemsPropType, SelectorItemPropType };
